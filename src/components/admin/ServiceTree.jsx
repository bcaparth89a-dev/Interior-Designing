import { motion } from "framer-motion";

export default function ServiceTree({
  data = [],
  parentId = null,
  onEdit,
  onDelete,
}) {
  const children = data.filter((item) => item.parentId === parentId);
  if (!children.length) return null;

  return (
    <ul className="relative ml-3 sm:ml-6 pl-4 sm:pl-6 space-y-6 border-l border-white/20">
      {children.map((item, index) => (
        <li key={item.id} className="relative">
          {/* 🔥 CONNECTOR DOT */}
          <span className="absolute -left-[9px] sm:-left-[10px] top-7 w-3 h-3 bg-white rounded-full shadow-lg" />

          {/* 🔥 CONNECTOR LINE (HORIZONTAL) */}
          <span className="absolute -left-[9px] top-7 w-5 sm:w-6 h-[2px] bg-white/20" />

          {/* 🔥 CARD */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="group bg-gradient-to-br from-[#0b0f0f] to-[#111] border border-gray-800 rounded-2xl p-4 sm:p-5 shadow-xl hover:shadow-2xl hover:border-[#2bb7a6] transition-all duration-300"
          >
            <div className="flex flex-col sm:flex-row gap-4 items-start">
              {/* 🔥 IMAGE */}
              {item.images?.[0] ? (
                <div className="relative overflow-hidden rounded-xl">
                  <img
                    src={item.images[0]}
                    alt=""
                    className="w-14 h-14 sm:w-16 sm:h-16 object-cover rounded-xl border border-gray-700 group-hover:scale-110 transition duration-500"
                  />
                </div>
              ) : (
                <div className="w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center bg-gray-800 rounded-xl text-xs text-gray-400 border border-gray-700">
                  No Img
                </div>
              )}

              {/* 🔥 TEXT */}
              <div className="flex-1 space-y-1">
                <p className="text-[10px] sm:text-xs text-[#2bb7a6] uppercase tracking-widest">
                  {item.type}
                </p>

                <h3 className="text-sm sm:text-base font-semibold text-white leading-tight">
                  {item.title}
                </h3>

                <p className="text-gray-400 text-xs sm:text-sm line-clamp-2">
                  {item.subtitle}
                </p>

                {/* 🔥 BUTTONS */}
                <div className="flex flex-wrap gap-2 mt-3">
                  <button
                    onClick={() => onEdit(item)}
                    className="px-3 py-1.5 text-xs sm:text-sm bg-yellow-500 text-black rounded-lg hover:bg-yellow-600 transition-all duration-300 shadow-md hover:scale-105"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => onDelete(item.id)}
                    className="px-3 py-1.5 text-xs sm:text-sm bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all duration-300 shadow-md hover:scale-105"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 🔥 CHILDREN TREE */}
          <div className="mt-4 relative">
            {/* vertical continuation line */}
            <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-white/10 hidden sm:block" />

            <ServiceTree
              data={data}
              parentId={item.id}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
