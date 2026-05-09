import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import api from "../../services/api";

const CATS = ["Hair", "Skin", "Makeup", "Nails", "Massage", "Other"];

const AdminGallery = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [file, setFile] = useState(null);
  const [caption, setCaption] = useState("");
  const [category, setCategory] = useState("Hair");
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchGallery();
  }, []);

  const fetchGallery = async () => {
    try {
      const { data } = await api.get("/gallery");
      setImages(data);
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return toast.error("Select an image");
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("image", file);
      fd.append("caption", caption);
      fd.append("category", category);
      await api.post("/gallery", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("Image uploaded");
      setFile(null);
      setCaption("");
      fetchGallery();
    } catch {
      toast.error("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Remove this image?")) return;
    try {
      await api.delete(`/gallery/${id}`);
      toast.success("Removed");
      setImages((p) => p.filter((i) => i._id !== id));
    } catch {
      toast.error("Could not remove");
    }
  };

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h1>Gallery</h1>
          <p>Manage salon showcase images</p>
        </div>
      </div>

      {/* Upload */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div
          style={{
            fontSize: "0.88rem",
            fontWeight: 500,
            color: "var(--cream)",
            marginBottom: 20,
            letterSpacing: "0.04em",
          }}
        >
          Upload New Image
        </div>
        <form onSubmit={handleUpload}>
          <div className="form-row">
            <div className="form-group">
              <label>Image File</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setFile(e.target.files[0])}
                required
              />
            </div>
            <div className="form-group">
              <label>Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {CATS.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Caption (optional)</label>
              <input
                type="text"
                placeholder="e.g. Bridal Updo"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
              />
            </div>
          </div>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={uploading}
          >
            {uploading ? "Uploading…" : "Upload Image"}
          </button>
        </form>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="loading">Loading gallery…</div>
      ) : images.length === 0 ? (
        <div className="empty-state">
          <h3>No images yet</h3>
          <p>Upload your first image above.</p>
        </div>
      ) : (
        <div className="gallery-admin-grid">
          {images.map((img) => (
            <div key={img._id} className="gallery-admin-item">
              <img src={img.imageUrl} alt={img.caption || img.category} />
              <div className="gallery-item-info">
                <div>
                  <div
                    style={{
                      fontSize: "0.85rem",
                      fontWeight: 500,
                      color: "var(--cream-2)",
                      marginBottom: 2,
                    }}
                  >
                    {img.caption || "—"}
                  </div>
                  <span className="gallery-item-cat">{img.category}</span>
                </div>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(img._id)}
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminGallery;
