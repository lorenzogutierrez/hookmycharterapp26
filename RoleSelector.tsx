type Props = {
    role: 'angler' | 'guide' | '';
    setRole: (r: 'angler' | 'guide' ) => void
}

export default function RoleSelector({ role, setRole }: Props) {
    return (
        <div className="flex justify-between">
            <label className="flex items-center space-x-2">
                <input
                    type="radio"
                    name="role"
                    value="angler"
                    checked={role === 'angler'}
                    onChange={() => setRole('angler')}
                    required
                />
                <span>Angler</span>
            </label>
            <label className="flex items-center space-x-2">
                <input
                    type="radio"
                    name="role"
                    value="guide"
                    checked={role === 'guide'}
                    onChange={() => setRole('guide')}
                />
                <span>Guide</span>
            </label>
        </div>
    );
}