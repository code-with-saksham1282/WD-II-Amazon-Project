function ProductBox({ title, image, link }) {
  return (
    <div className="box">
      <h2>{title}</h2>

      <img
        src={image}
        alt={title}
        style={{
          width: "100%",
          height: "280px",
          objectFit: "cover",
          marginTop: "10px",
        }}
      />

      <p>{link}</p>
    </div>
  );
}

export default ProductBox;