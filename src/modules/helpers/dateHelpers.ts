export const format = (date: Date | undefined, format: string) => {
    if(!date)
        return undefined;
    
    let result = format;

    result = result.replace("yyyy", `${date.getFullYear()}`)
        .replace("dd", `${date.getDate() < 10 ? '0': ''}${date.getDate()}`)
        .replace("mm", `${date.getMonth()+1}`);

    return result;
}