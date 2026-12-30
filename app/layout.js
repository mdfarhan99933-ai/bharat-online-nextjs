export const metadata = {
  title: 'Bharat Online Katghora | Digital & CSC Services',
  description: 'Aadhaar, PAN, GST, ITR, Udyam, FSSAI, Ayushman & Certificate Services - Stadium Complex, Shop No. 04, Katghora',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'system-ui, -apple-system, sans-serif', backgroundColor: '#f8fafc', color: '#0f172a' }}>
        {children}
      </body>
    </html>
  );
}
