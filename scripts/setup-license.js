// scripts/setup-license.js
// Marca una licencia válida para un usuario usando la cuenta "authority"
const hre = require("hardhat");

async function main() {
  const licenseRegistryAddress = process.env.LICENSE_REGISTRY;
  const userAddress = process.env.USER_ADDRESS;

  if (!licenseRegistryAddress || !userAddress) {
    throw new Error(
      "Faltan variables de entorno. Define LICENSE_REGISTRY y USER_ADDRESS"
    );
  }

  // Obtenemos signers: [deployer, authority, user1, ...]
  const [deployer, authority] = await hre.ethers.getSigners();
  console.log("Authority signer:", authority.address);

  const LicenseRegistry = await hre.ethers.getContractAt(
    "LicenseRegistry",
    licenseRegistryAddress,
    authority
  );

  const tx = await LicenseRegistry.setLicense(userAddress, true);
  await tx.wait();

  console.log(`✅ License granted to: ${userAddress}`);
}

main().catch((error) => {
  console.error("Error in setup-license:", error.message);
  process.exitCode = 1;
});
