import "./globals.css";

export const metadata = {
  title: "FileProof | Decentralized Verification",
  description: "Sleek multi-page app for SHA-256 proof registration and verification on Sepolia"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
