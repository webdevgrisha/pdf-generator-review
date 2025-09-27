const SVG_Loader = () => (
    <>
        <style>
            {`
            @keyframes svg-loader-spin {
                from {
                    transform: rotate(0deg);
                }
                to {
                    transform: rotate(360deg);
                }
            }
            .svg-loader {
                animation: svg-loader-spin 0.8s linear infinite;
            }
        `}
        </style>
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16px"
            height="16px"
            viewBox="0 0 24 24"
            className="svg-loader"
        >
            <circle
                cx="12"
                cy="12"
                r="9"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
                strokeDasharray="42 14"
                strokeLinecap="round"
            />
        </svg>
    </>
);

export { SVG_Loader }