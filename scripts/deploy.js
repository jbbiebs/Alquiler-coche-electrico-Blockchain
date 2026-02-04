const hre = require("hardhat");

async function main() {
  const [deployer, authority] = await hre.ethers.getSigners();

  console.log("Deployer:", deployer.address);
  console.log("Authority (traffic):", authority.address);

  // 1) Deploy LicenseRegistry con la autoridad de tráfico
  const LicenseRegistry = await hre.ethers.getContractFactory("LicenseRegistry");
  const licenseRegistry = await LicenseRegistry.deploy(authority.address);
  // await licenseRegistry.deployed();   // <-- ELIMINAR ESTA LÍNEA
  console.log("LicenseRegistry deployed at:", await licenseRegistry.getAddress());

  // 2) Deploy CarRental apuntando al LicenseRegistry
  const CarRental = await hre.ethers.getContractFactory("CarRental");
  const carRental = await CarRental.deploy(await licenseRegistry.getAddress());
  // await carRental.deployed();         // <-- ELIMINAR ESTA LÍNEA
  console.log("CarRental deployed at:", await carRental.getAddress());

  // 3) Registrar un coche de ejemplo (carId = 1, fianza = 0.1 ETH)
  const depositRequired = hre.ethers.parseEther("0.1");
  const tx = await carRental.registerCar(1, depositRequired);
  await tx.wait();
  console.log("Car 1 registered with deposit:", depositRequired.toString());

  console.log("\n✅ Deployment completed");
  console.log("LICENSE_REGISTRY=", await licenseRegistry.getAddress());
  console.log("CAR_RENTAL=", await carRental.getAddress());
  console.log("AUTHORITY=", authority.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
