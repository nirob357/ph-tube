function convertTime(totalSecond) {
    const hour = Math.floor(totalSecond / 3600);
    let remainSecond = totalSecond % 3600;
    const minute = Math.floor(remainSecond / 60);
    const second = remainSecond % 60;

    const currentTime = `${hour} hour ${minute} minute ${second} second ago`;
    return currentTime;
}
