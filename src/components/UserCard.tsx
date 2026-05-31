type UserCardProps = {
    name: string,
    role: string,
};

function UserCard({
    name,
    role,
}: UserCardProps) {
    return (
        <div className="border rounded-lg p-4 shadow">
            <h3 className="font-bold text-lg">
                {name}
            </h3>
            <p className="text-gray-600">
                {role}
            </p>
        </div>
    );
}

export default UserCard;
