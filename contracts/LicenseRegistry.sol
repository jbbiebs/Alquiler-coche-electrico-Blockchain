// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/// @title Registro simplificado de licencias de conducir
contract LicenseRegistry {
    address public authority; // "Dirección General de Tráfico" en la PoC

    mapping(address => bool) public hasValidLicense;

    event LicenseUpdated(address indexed user, bool valid);

    modifier onlyAuthority() {
        require(msg.sender == authority, "Not authority");
        _;
    }

    constructor(address _authority) {
        require(_authority != address(0), "Zero authority");
        authority = _authority;
    }

    /// @notice La autoridad marca o revoca una licencia
    function setLicense(address user, bool valid) external onlyAuthority {
        require(user != address(0), "Zero user");
        hasValidLicense[user] = valid;
        emit LicenseUpdated(user, valid);
    }
}
