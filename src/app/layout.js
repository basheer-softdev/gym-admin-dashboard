import "./globals.css";

export const metadata = {
  title: "GYM Admin Dashboard",
  description: "Created By Mohamed Basheer Y",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
