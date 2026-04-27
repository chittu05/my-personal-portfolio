export default function Footer() {
  return (
    <footer style={{ textAlign: 'center', padding: '2rem 0', backgroundColor: 'var(--secondary-color)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      <p style={{ color: '#94a3b8' }}>
        &copy; {new Date().getFullYear()} Chitta Padarabinda Behera. Built with Next.js.
      </p>
    </footer>
  );
}
