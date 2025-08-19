import Header from "../../components/common/Header";

export default function About() {
  return (
    <>
      <Header />
      <section className="py-24 relative bg-base-200 min-h-[calc(100vh-5.7rem)]">
        <div className="w-full max-w-7xl px-4 md:px-5 lg:px-5 mx-auto">
          <div className="w-full justify-start items-center gap-12 grid lg:grid-cols-2 grid-cols-1">
            {/* Left Side - Images */}
            <div className="w-full justify-center items-start gap-6 grid sm:grid-cols-2 grid-cols-1 lg:order-first order-last">
              <div className="pt-24 lg:justify-center sm:justify-end justify-start items-start gap-2.5 flex">
                <img
                  className="rounded-xl object-cover"
                  src="https://media.istockphoto.com/id/186132822/photo/cotton-field.jpg?s=612x612&w=0&k=20&c=nx887iZLcrwpFWCNtXXh5oBslD3DzZpzWCbIsirJU_o="
                  alt="Cotton field with healthy plants"
                />
              </div>
              <img
                className="sm:ml-0 ml-auto rounded-xl object-cover h-96"
                src="https://thumbs.dreamstime.com/b/close-up-cotton-plant-branch-fluffy-white-bolls-surrounded-vibrant-green-leaves-natural-light-close-up-cotton-378788747.jpg"
                alt="Farmer inspecting cotton plant"
              />
            </div>

            {/* Right Side - Text */}
            <div className="w-full flex-col justify-center lg:items-start items-center gap-10 inline-flex">
              <div className="w-full flex-col justify-center items-start gap-8 flex">
                <div className="w-full flex-col justify-start lg:items-start items-center gap-3 flex">
                  <h2 className="text-base-content text-4xl font-bold font-manrope leading-normal lg:text-start text-center">
                    Protecting Cotton, Empowering Farmers
                  </h2>
                  <p className="text-base-content/50 text-base font-normal leading-relaxed lg:text-start text-center">
                    Our mission is to help cotton farmers detect plant diseases
                    early through AI-powered image analysis. By combining
                    technology with agricultural expertise, we aim to minimize
                    crop losses, improve yields, and ensure sustainable farming
                    for future generations.
                  </p>
                </div>

                {/* Stats Section */}
                <div className="w-full lg:justify-start justify-center items-center sm:gap-10 gap-5 inline-flex">
                  <div className="flex-col justify-start items-start inline-flex">
                    <h3 className="text-base-content text-4xl font-bold font-manrope leading-normal">
                      4
                    </h3>
                    <h6 className="text-base-content/50 text-base font-normal leading-relaxed">
                      Diseases Detected
                    </h6>
                  </div>
                  <div className="flex-col justify-start items-start inline-flex">
                    <h4 className="text-base-content text-4xl font-bold font-manrope leading-normal">
                      95%+
                    </h4>
                    <h6 className="text-base-content/50 text-base font-normal leading-relaxed">
                      Prediction Accuracy
                    </h6>
                  </div>
                  <div className="flex-col justify-start items-start inline-flex">
                    <h4 className="text-base-content text-4xl font-bold font-manrope leading-normal">
                      500+
                    </h4>
                    <h6 className="text-base-content/50 text-base font-normal leading-relaxed">
                      Farmers Benefited
                    </h6>
                  </div>
                </div>
              </div>

              <button className="btn btn-primary btn-lg">Learn More</button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
