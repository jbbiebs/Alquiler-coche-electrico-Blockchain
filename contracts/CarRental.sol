// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "./LicenseRegistry.sol";

/// @title Alquiler de coche electrico "cero intervención" (PoC)
contract CarRental {
    LicenseRegistry public licenseRegistry;
    address public owner; // operador de la flota

    struct Car {
        bool exists;
        uint256 depositRequired; // en wei
    }

    struct Rental {
        address renter;
        uint256 carId;
        uint256 depositPaid;
        bool active;
    }

    mapping(uint256 => Car) public cars;
    mapping(uint256 => Rental) public rentals; // carId -> rental actual

    event CarRegistered(uint256 indexed carId, uint256 depositRequired);
    event CarUnlocked(uint256 indexed carId, address indexed renter);
    event CarReturned(uint256 indexed carId, address indexed renter);

    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    constructor(address _licenseRegistry) {
        require(_licenseRegistry != address(0), "Zero registry");
        licenseRegistry = LicenseRegistry(_licenseRegistry);
        owner = msg.sender;
    }

    /// @notice Registrar un coche y definir la fianza requerida
    function registerCar(uint256 carId, uint256 depositRequired) external onlyOwner {
        require(!cars[carId].exists, "Car already exists");
        cars[carId] = Car({exists: true, depositRequired: depositRequired});
        emit CarRegistered(carId, depositRequired);
    }

    /// @notice Alquilar un coche: verifica licencia + fianza en una sola transacción
    function rentCar(uint256 carId) external payable {
        Car memory car = cars[carId];
        require(car.exists, "Car does not exist");

        // 1) Verificar "credencial" (licencia)
        require(
            licenseRegistry.hasValidLicense(msg.sender),
            "No valid license"
        );

        // 2) Verificar fianza
        require(msg.value >= car.depositRequired, "Deposit too low");

        Rental storage r = rentals[carId];
        require(!r.active, "Car already rented");

        // 3) Registrar alquiler y simular apertura de coche
        r.renter = msg.sender;
        r.carId = carId;
        r.depositPaid = msg.value;
        r.active = true;

        emit CarUnlocked(carId, msg.sender);
    }

    /// @notice Devolver coche y liberar la fianza (simplificado)
    function returnCar(uint256 carId) external {
        Rental storage r = rentals[carId];
        require(r.active, "No active rental");
        require(r.renter == msg.sender, "Not renter");

        uint256 deposit = r.depositPaid;

        r.active = false;
        r.depositPaid = 0;
        r.renter = address(0);

        // Devolver la fianza
        (bool ok, ) = msg.sender.call{value: deposit}("");
        require(ok, "Refund failed");

        emit CarReturned(carId, msg.sender);
    }
}
