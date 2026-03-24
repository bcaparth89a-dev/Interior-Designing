import { useNavigate } from "react-router-dom";

export default function ServiceTreeView({ data, parentId = null }) {
  const navigate = useNavigate();

  // 🔥 FIXED ROOT MATCHING
  const children = data.filter(
    (item) =>
      item.parentId === parentId || (!item.parentId && parentId === null),
  );

  if (!children.length) {
    if (parentId === null) {
      return <p className="text-center">No Services Found ❌</p>;
    }
    return null;
  }

  return (
    <div className="space-y-4">
      {children.map((item) => (
        <div key={item.id} className="bg-[#111] p-4 rounded border">
          {/* IMAGE */}
          {item.image && (
            <img
              src={item.image}
              className="w-full h-40 object-cover rounded mb-3"
            />
          )}

          {/* TITLE */}
          <h2
            className="text-lg font-semibold cursor-pointer hover:text-[#2bb7a6]"
            onClick={() => {
              if (item.type === "product") {
                navigate(`/product/${item.id}`);
              }
            }}
          >
            {item.title}
          </h2>

          {/* DESCRIPTION */}
          <p className="text-gray-400 text-sm">{item.description}</p>

          {/* CHILDREN */}
          <div className="ml-6 mt-4 border-l pl-4">
            <ServiceTreeView data={data} parentId={item.id} />
          </div>
        </div>
      ))}
    </div>
  );
}
