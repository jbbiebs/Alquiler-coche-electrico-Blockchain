// scripts/rent-car.js
// El "usuario" alquila el coche: verifica licencia + paga fianza + desbloquea
const hre = require("hardhat");

async function main() {
  const carRentalAddress = process.env.CAR_RENTAL;
  const carIdEnv = process.env.CAR_ID || "1";

  if (!carRentalAddress) {
    throw new Error("Falta CAR_RENTAL en variables de entorno");
  }

  const carId = parseInt(carIdEnv, 10);

  const [, , user] = await hre.ethers.getSigners(); // tercer signer como "usuario"
  console.log("User (renter):", user.address);

  const carRental = await hre.ethers.getContractAt(
    "CarRental",
    carRentalAddress,
    user
  );

  // Leer la fianza requerida
  const car = await carRental.cars(carId);
  if (!car.exists) {
    throw new Error("Car does not exist");
  }

  const depositRequired = car.depositRequired;
  console.log("Deposit required:", depositRequired.toString());

  // Alquilar coche: manda la fianza en value
  const tx = await carRental.rentCar(carId, {
    value: depositRequired,
  });

  const receipt = await tx.wait();
  console.log("✅ rentCar tx hash:", receipt.transactionHash);

  // Buscar evento CarUnlocked
  for (const log of receipt.logs) {
    try {
      const parsed = carRental.interface.parseLog(log);
      if (parsed.name === "CarUnlocked") {
        console.log(
          `🚗 CarUnlocked event: carId=${parsed.args.carId.toString()}, renter=${parsed.args.renter}`
        );
      }
    } catch (_) {
      // ignorar logs que no sean de este contrato
    }
  }
}

main().catch((error) => {
  console.error("Error in rent-car:", error.message);
  process.exitCode = 1;
});
