const UserCard = ({ user }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-5 flex flex-col items-center text-center">

      {/* Avatar */}
      <img
        src={user.picture.large}
        alt={user.name.first}
        className="w-24 h-24 rounded-full object-cover border-4 border-pink-200"
      />

      {/* Name */}
      <h2 className="mt-4 text-lg font-semibold">
        {user.name.first} {user.name.last}
      </h2>

      {/* Email */}
      <p className="text-gray-500 text-sm">{user.email}</p>

      {/* Location */}
      <p className="text-gray-400 text-xs mt-1">
        📍 {user.location.city}, {user.location.country}
      </p>

      {/* Extra Info */}
      <div className="mt-4 text-sm text-gray-600 space-y-1">
        <p>📞 {user.phone}</p>
        <p>🎂 {new Date(user.dob.date).toLocaleDateString()}</p>
      </div>

      {/* Badge */}
      <span className="mt-3 px-3 py-1 bg-pink-100 text-pink-600 rounded-full text-xs">
        {user.gender}
      </span>
    </div>
  );
};

export default UserCard;