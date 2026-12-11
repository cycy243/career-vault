const pad = (num: number) => num < 10 ? `0${num}` : `${num}`

export const format = (date: Date | undefined, format: string) => {
    if(!date)
        return undefined;
    
    let result = format;

    result = result.replace("yyyy", `${date.getFullYear()}`)
        .replace("dd", `${pad(date.getDate())}`)
        .replace("mm", `${pad(date.getMonth()+1)}`);

    return result;
}