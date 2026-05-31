
import UserCard from "../components/UserCard";

const users = [
    {
        id: 1,
        name: "Alice Johnson",
        role: "Frontend Developer",
    },
    {
        id: 2,
        name: "Bob Smith",
        role: "Backend Developer",
    },
    {
        id: 3,
        name: "Charlie Brown",
        role: "Full Stack Developer",
    }
];

function Home() {
    return (
        <section className="py-16">
            <h2 className="text-3xl font-bold text-center mb-8">
                Meet Our Team
            </h2>

            <div className="grid md:grid-cols-3 gap-4">
                {users.map((user) => (
                    <UserCard 
                        key={user.id}
                        name={user.name}
                        role={user.role}
                    />
                ))}
            </div>
        </section>
    );
}

export default Home;