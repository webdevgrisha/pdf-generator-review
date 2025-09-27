function initDate(): string {
    return new Date().toISOString().split("T")[0]
}

export { initDate }