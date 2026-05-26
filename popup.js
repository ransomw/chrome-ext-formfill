console.log("This is a popup!")

const manifest = chrome.runtime.getManifest()

console.log(manifest)

chrome.bookmarks.getTree((res) => {
    console.log(res)
})

