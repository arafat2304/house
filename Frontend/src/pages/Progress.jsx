import { useEffect, useState } from "react";
import API from "../api";
import { uploadToCloudinary } from "../utils/cloudinaryUpload";

export default function Progress() {
  const [list, setList] = useState([]);
  const [photo, setPhoto] = useState(null);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const fetchData = () =>
    API.get("/progress").then((r) => setList(r.data));

  useEffect(() => {
    fetchData();
  }, []);

  const submit = async (e) => {
    e.preventDefault();

    let imgUrl = "";
    if (photo) imgUrl = await uploadToCloudinary(photo);

    await API.post("/progress", {
      title,
      description: desc,
      photos: [imgUrl],
    });

    fetchData();
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-3">House Progress</h2>

      <form
        onSubmit={submit}
        className="bg-white p-4 rounded-lg shadow grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        <input
          className="border p-2 rounded"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          className="border p-2 rounded"
          placeholder="Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />
        <input
          type="file"
          className="border p-2 rounded"
          onChange={(e) => setPhoto(e.target.files[0])}
        />

        <button className="col-span-1 md:col-span-3 bg-blue-600 text-white p-2 rounded">
          Add Progress
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        {list.map((item) => (
          <div key={item._id} className="bg-white p-3 rounded shadow">
            <h4 className="font-bold">{item.title}</h4>
            <p className="text-sm">{item.description}</p>

            <div className="flex gap-2 mt-2 flex-wrap">
              {item.photos.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  className="w-32 h-32 object-cover rounded"
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
