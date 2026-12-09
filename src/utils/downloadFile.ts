export async function downloadResponse(response: Response, fallbackName: string): Promise<void> {
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const contentDisposition = response.headers.get("content-disposition");
    const match = contentDisposition?.match(/filename="?([^";]+)"?/i);

    link.href = url;
    link.download = match?.[1] ?? fallbackName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
}
