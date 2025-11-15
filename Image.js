import React from "react";

const Image = ({ src, alt, width }) => {
  return (
    <img
      src={src}
      alt={alt}
      style={{
        width: width || "150px",
        borderRadius: "50%",
      }}
      onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
      onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
    />
  );
};

export default Image;
