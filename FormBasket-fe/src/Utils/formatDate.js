export default function formatDate(date) {
    if (!date) {
        return "Date not available";
    }

    return new Date(date).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
}