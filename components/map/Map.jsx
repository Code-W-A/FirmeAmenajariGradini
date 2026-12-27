import { MAP_AREAS } from "./mapAreas";

// `counties`: [{ slug, name }] that may be linked (indexable, with companies).
// When omitted, every county polygon is linked with its built-in name.
export default function Map({ counties }) {
  const names = Array.isArray(counties)
    ? new globalThis.Map(counties.map((county) => [county.slug, county.name]))
    : null;
  const areas = names ? MAP_AREAS.filter((area) => names.has(area.slug)) : MAP_AREAS;

  return (
    <div className="map-container-class">
      <img
        src="/assets/harta.png"
        useMap="#m_harta"
        alt="Harta Romaniei cu firme de amenajari gradini pe judete"
        width="398"
        height="280"
        loading="lazy"
        className="map-img-class"
      />
      <map name="m_harta" style={{ display: "inline" }}>
        {areas.map((area) => {
          const label = `Firme amenajari gradini ${names?.get(area.slug) || area.name}`;
          return (
            <area
              key={`${area.slug}-${area.coords.slice(0, 16)}`}
              href={`/judet/${area.slug}`}
              shape="poly"
              coords={area.coords}
              alt={label}
              title={label}
            />
          );
        })}
      </map>
    </div>
  );
}
