import mermaid from "mermaid";

mermaid.initialize({
    startOnLoad: false,
    theme: "base",
    themeVariables: {
        primaryColor: "#e8f4fd",
        primaryTextColor: "#1a1a1a",
        primaryBorderColor: "#4a9eda",
        lineColor: "#666666",
        secondaryColor: "#f0f7ee",
        tertiaryColor: "#fef3e2",
        edgeLabelBackground: "#f7f9fc",
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
        fontSize: "14px",
    },
    flowchart: {
        htmlLabels: true,
        curve: "basis",
        padding: 12,
        nodeSpacing: 50,
        rankSpacing: 60,
        useMaxWidth: true,
    },
    securityLevel: "loose",
});

export default mermaid;
