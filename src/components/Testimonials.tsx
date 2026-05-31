
const testimonials = [
    {
        id: 1,
        name: "Emily Davis",
        feedback: "This course helped me understand React.",
    },
    {
        id: 2,
        name: "Michael Brown",
        feedback: "I built my first landing page successfully.",
    },
];

function Testimonials() {
    return (
        <section className="py-16">
            <h2 className="text-3xl font-bold text-center mb-8">
                Testimonials
            </h2>

            <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
                {testimonials.map((testimonial) => (
                    <div
                        key={testimonial.id}
                        className="border p-6 rounded-lg"
                        >
                            <p>{testimonial.feedback}</p>

                            <h4 className="font-bold mt-3">
                                - {testimonial.name}
                            </h4>
                        </div>
                ))}
            </div>
        </section>
    );
}

export default Testimonials;