export const format = (date: Date | undefined, format: string) => {
    if(!date)
        return '';
    
    let result = format;

    result = result.replace("yyyy", `${date.getFullYear()}`)
        .replace("dd", `${date.getDate()}`)
        .replace("mm", `${date.getMonth()+1}`);

    return result;
}