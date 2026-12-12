import Link from "next/link";

export default function NotFound() {
  return (
    <section
      style={{
        padding: "40px 0",
        background: "#fff",
        fontFamily: "'Arvo', serif",
        textAlign: "center",
        minHeight: "70vh",
      }}
    >
      <div
        style={{
          backgroundImage:
            "url(https://cdn.dribbble.com/users/285475/screenshots/2083086/dribbble_1.gif)",
          height: "400px",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <h1 style={{ fontSize: "80px", margin: 0 }}>404</h1>
      </div>
      <div style={{ marginTop: "-50px" }}>
        <h3 style={{ fontSize: "40px", margin: "10px 0" }}>
          Look like you&apos;re lost
        </h3>
        <p>the page you are looking for not avaible!</p>
        <Link
          href="/"
          style={{
            color: "#fff",
            padding: "10px 20px",
            background: "#39ac31",
            margin: "20px 0",
            display: "inline-block",
            textDecoration: "none",
          }}
        >
          Go to Home
        </Link>
      </div>
    </section>
  );
}
