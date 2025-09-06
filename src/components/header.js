export default function Header() {
  return (
    <header
      style={{
        background: "linear-gradient(to right, #3b82f6, #8b5cf6, #ec4899)",
        boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "1rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1
          style={{
            fontSize: "1.8rem",
            fontWeight: "bold",
            color: "white",
            textShadow: "1px 1px 3px rgba(0,0,0,0.3)",
          }}
        >
          MyBrand
        </h1>
        <button
          style={{
            background: "transparent",
            border: "none",
            color: "white",
            fontSize: "1.5rem",
            cursor: "pointer",
          }}
        >
          ☰
        </button>
      </div>
    </header>
  );
}
