export default function AboutLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
      <h1>hello layoyt</h1>
        {children}
      </body>
    </html>
  );
}