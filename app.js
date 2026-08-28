const supabaseUrl = "https://afaeflhduoqffylpontx.supabase.co"
const supabasekey = "sb_publishable_AtQ8VpU2TTjQdMYhmcfzQA_2iAR9mFn"
const {createClient} = supabase;

const client = createClient(supabaseUrl,supabasekey);

console.log(client);

const upload = document.querySelector("#uploadBtn")


// uploading file in supabase
upload.addEventListener("click", async () => {
    const file = document.querySelector("#picture")
    const uploadedFile = file.files[0]
    const { data, error } = await client
        .storage
        .from('images')
        .upload(uploadedFile.name, uploadedFile, {
            cacheControl: '3600',
            upsert : false
        })

    if (data) {
        console.log(data)
    }
    else {
        console.log(error)
    }

    // showing the file on ui
    const { data: urlData } = client
        .storage
        .from('images')
        .getPublicUrl("bulb on")
    console.log(urlData.publicUrl)

    const preview = document.querySelector("#preview")

    preview.src = urlData.publicUrl



})


// update 


const update = document.querySelector("#updateBtn")


// uploading file in supabase
update.addEventListener("click", async () => {
    const file = document.querySelector("#picture")
    const uploadedFile = file.files[0]
    const { data, error } = await client
        .storage
        .from('images')
        .update("bulb on", uploadedFile, {
            cacheControl: '3600',
        })

    if (data) {
        console.log(data)
    }
    else {
        console.log(error)
    }

    // showing the file on ui
    const { data: urlData } = client
        .storage
        .from('images')
        .getPublicUrl("bulb on")
    console.log(urlData.publicUrl)

    const preview = document.querySelector("#preview")

    preview.src = urlData.publicUrl



})
