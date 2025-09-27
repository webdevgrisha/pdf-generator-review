const fieldConfig = {
    fullName: {
        individual: {
            name: "Full name",
            placeholder: "Surname Name",
        },
        company: {
            name: "Company name",
            placeholder: "LTD Company",
        },
    },
    passport: {
        individual: {
            name: "Your passport number or ID ",
            placeholder: "XX XXXXXX",
        },
        company: {
            name: "Company registration number",
            placeholder: "XX XXXXXX",
        },
    },
} as const;




export { fieldConfig }