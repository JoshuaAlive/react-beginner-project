
const services = [
    {
        id: 1,
        title: "Web Development",
        description: "Build responsive websites",
    },
    {
        id: 2,
        title: "Mobile Apps",
        description: "Create cross-platform mobile apps",
    },
    {
        id: 3,
        title: "UI/UX Design",
        description: "Design user-friendly interfaces",
    },
];

function Services() {
    return (
        <section className="py-16 bg-gray-100">
            <h2 className="text-3xl font-bold text-center mb-10">
                Services
            </h2>

            <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 px-4">
                {services.map((service) => (
                    <div 
                        key={service.id}
                        className="bg-white p-6 rounded-lg shadow"
                        >
                            <h3 className="font-bold text-xl mb-2">
                                {service.title}
                            </h3>

                            <p>{service.description}</p>
                        </div>
                ))}
            </div>
        </section>
    );
}

export default Services;