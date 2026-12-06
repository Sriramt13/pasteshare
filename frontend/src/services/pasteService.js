export const createPaste = async (pasteData) => {
    const response = await fetch("/api/pastes", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(pasteData),
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
        throw new Error(
            data?.details?.[0]?.message ||
            data?.error ||
            "Failed to create paste"
        );
    }

    if (!data?.id || !data?.url) {
        throw new Error("Invalid response from server");
    }

    return data;
};