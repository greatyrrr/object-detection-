export const renderPredictions = (predictions, ctx) => {
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

    // Fonts
    const font = "16px sans-serif";
    ctx.font = font;
    ctx.textBaseline = "top";

    predictions.forEach((prediction) => {
        const [x, y, width, height] = prediction["bbox"];

        // Correct access of class property
        const IsPerson = prediction.class === "person";

        // Bounding box
        ctx.strokeStyle = IsPerson ? "#FF0000" : "#00FFFF";
        ctx.lineWidth = 4;
        ctx.strokeRect(x, y, width, height);

        // Fill the color with corrected template literal syntax
        ctx.fillStyle = `rgba(255, 0, 0, ${IsPerson ? 0.2 : 0})`;
        ctx.fillRect(x, y, width, height);

        // Draw the label background with corrected fill style
        ctx.fillStyle = IsPerson ? "#FF0000" : "#00FFFF";
        const textWidth = ctx.measureText(prediction.class).width;
        const textHeight = parseInt(font, 10); // Correct way to parse font size
        ctx.fillRect(x, y, textWidth + 4, textHeight + 4);

        // Set fill style for the text
        ctx.fillStyle = "#000000";
        ctx.fillText(prediction.class, x, y);

    
    });
};
