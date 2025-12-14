function fileListToString(fileList) {
    const files = [];
    for (const file of fileList)
        files.push(file.name);
    return files.join(",");
}
export { fileListToString };
//# sourceMappingURL=Utilities.js.map