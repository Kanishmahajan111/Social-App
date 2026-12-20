// har user ka avatar apne naam ke hisaab se ek fixed brown shade me dikhta hai
const SHADES = ['#7a5238', '#a0714f', '#5e3d2a', '#b8906f', '#8c6a4d', '#6b4a35'];

function shadeFor(name) {
  let sum = 0;
  for (const ch of name) sum += ch.charCodeAt(0);
  return SHADES[sum % SHADES.length];
}

export default function Avatar({ name, size = 40 }) {
  return (
    <div
      className="avatar"
      style={{ background: shadeFor(name), width: size, height: size, fontSize: size * 0.42 }}
    >
      {name[0].toUpperCase()}
    </div>
  );
}
