export default function TrainerCard({ name, specialty, experience, image }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
      <div className="relative h-64 overflow-hidden group">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 text-center mb-2">{name}</h3>
        <p className="text-blue-600 text-center mb-2 font-medium">{specialty}</p>
        <p className="text-gray-500 text-center text-sm">{experience} years experience</p>
      </div>
    </div>
  );
}
