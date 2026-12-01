export default function Footer() {
  return (
    <footer>
      <a className="brand" href="#home">
        <span className="brand-mark">S3</span>
        <span>
          <span className="brand-name">S3 DATACOM SOLUTIONS</span>
          <span className="brand-tag">CONNECT • INTEGRATE • TRANSFORM</span>
        </span>
      </a>
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        <a href="#build">What we build</a>
        <a href="#process">How we build</a>
        <a href="#solutions">Solutions</a>
        <a href="#careers">Careers</a>
        <a href="#contact">Contact</a>
      </div>
      <span>© {new Date().getFullYear()} S3 Datacom Solutions. All rights reserved.</span>
    </footer>
  );
}