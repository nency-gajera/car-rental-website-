import partners1 from "./assest/icon-partners-1.svg"
import partners2 from "./assest/icon-partners-2.svg"
import partners3 from "./assest/icon-partners-3.svg"
import partners4 from "./assest/icon-partners-4.svg"

export default function Partners() {

  const partner = [
    partners1,
    partners2,
    partners3,
    partners4,
    partners3,
    partners2,
    partners4,
    partners1,
  ]

  return (
    <>
      <div className="section pt-[4%] pb-[4%] relative space-y-8">
        <div className="content-col text-black w-full lg:w-1/2 relative gap-8 mx-auto">
          <div className="main-title flex flex-col text-center mx-auto gap-3">
            <span className="sub-title" data-aos="fade-down" data-aos-delay="100">
              Executive Partners
            </span>

            <h2 className="heading-1 max-w-120" data-aos="fade-down" data-aos-delay="200">
              Trusted Partners
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-10">
          {partner.map((item, index) => (
            <div
              key={index}
              className="partners-item bg-heading w-full flex justify-center items-center rounded-lg px-12 py-5"
              data-aos="fade-center"
              data-aos-delay={100 + index * 120}
            >
              <img 
                src={item}
                alt={`partner-${index}`}
                className="section-image"
              />
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
