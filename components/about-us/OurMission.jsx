import Image from "next/image";

const PROMISES = [
  {
    id: 1,
    icon: "flaticon-user",
    text: "sa gasesti rapid firme de amenajari gradini din judetul si orasul tau",
  },
  {
    id: 2,
    icon: "flaticon-home",
    text: "sa vezi pe o singura pagina datele de contact, serviciile si zona in care lucreaza fiecare firma",
  },
  {
    id: 3,
    icon: "flaticon-home",
    text: "sa contactezi direct specialistul potrivit, fara intermediari si fara costuri pentru tine",
  },
];

const OurMission = () => {
  return (
    <>
      <div className="pr30 col-lg-8 col-xl-7 order-2 order-md-1 mt-sm-0 mt-3">
        <div className="about_content">
          <p className="large">
            FirmeAmenajariGradini.ro este un director national cu firme de
            proiectare, amenajare si intretinere a gradinilor si spatiilor
            verzi, organizat pe judete si localitati.
          </p>
          <h2>Ce gasesti pe FirmeAmenajariGradini.ro?</h2>
          <p>
            Peisagisti si firme specializate in gazon, sisteme de irigatii,
            plante ornamentale, alei, terase si intretinerea spatiilor verzi,
            atat pentru gradini rezidentiale, cat si pentru spatii comerciale.
          </p>
          <p>Ne-am propus:</p>

          <ul className="ab_counting">
            {PROMISES.map((item) => (
              <li className="list-inline-item" key={item.id}>
                <div className="about_counting">
                  <div className="icon">
                    <span className={item.icon}></span>
                  </div>
                  <div className="details">
                    <p className="mb-2">{item.text}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="col-lg-4 col-xl-5 order-1 order-md-2">
        <div className="about_thumb">
          <Image
            width={400}
            height={400}
            className="img-fluid w100"
            src="/assets/gradina-fericita.svg"
            alt=""
            preload
            fetchPriority="high"
          />
        </div>
      </div>
    </>
  );
};

export default OurMission;
