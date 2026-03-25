const ALAMAT_API = "http://localhost:3000/api/v1/notes";

async function ambilData() {
    try {
        const respon = await fetch(ALAMAT_API);
        const data = await respon.json();
        tampilkanData(data);
    } catch (error) {
        console.error("Gagal mengambil data:", error);
    }
}


let listCatatanGlobal = [];

function tampilkanData(listCatatan) {
    listCatatanGlobal = listCatatan; 
    const tempat = document.getElementById("tempatCatatan");
    tempat.innerHTML = "";

    listCatatan.forEach((item, index) => {
        const tglMentah = item.tanggal_dibuat ? new Date(item.tanggal_dibuat) : new Date();
        const tgl = tglMentah.toLocaleString('id-ID');
        
        // Ambil potongan teks untuk preview (max 80 karakter)
        const previewIsi = item.isi.length > 80 ? item.isi.substring(0, 80) + "..." : item.isi;

        tempat.innerHTML += `
            <div class="kartu">
                <h3 onclick="lihatDetail(${index})" style="cursor:pointer; color:#2980b9;">
                    ${item.judul}
                </h3>
                <p>${previewIsi}</p>
                <div style="margin-top: 15px;">
                    <button class="btn-edit" onclick="bukaInputDariIndex(${index})">Edit</button>
                    <button class="btn-hapus" onclick="hapusData('${item.id}')">Hapus</button>
                </div>
            </div>
        `;
    });
}
function bukaInput(id = '', jdl = '', isi = '') {
    document.getElementById("popupInput").style.display = "block";
    document.getElementById("idCatatan").value = id;
    document.getElementById("inputJudul").value = jdl;
    document.getElementById("inputIsi").value = isi;
    document.getElementById("judulPopup").innerText = id ? "Edit Catatan" : "Catatan Baru";
}

function tutupInput() {
    document.getElementById("popupInput").style.display = "none";
}


function lihatDetail(index) {
    const data = listCatatanGlobal[index];
    const tgl = new Date(data.tanggal_dibuat).toLocaleString('id-ID');

    document.getElementById("popupBaca").style.display = "block";
    document.getElementById("tampilJudul").innerText = data.judul;
    document.getElementById("tampilIsi").innerText = data.isi; 
    document.getElementById("tampilTanggal").innerText = tgl;
}


function bukaInputDariIndex(index) {
    const data = listCatatanGlobal[index];
    
    document.getElementById("popupInput").style.display = "block";
    document.getElementById("idCatatan").value = data.id;
    document.getElementById("inputJudul").value = data.judul;
    document.getElementById("inputIsi").value = data.isi;
    document.getElementById("judulPopup").innerText = "Edit Catatan";
}
function tutupBaca() {
    document.getElementById("popupBaca").style.display = "none";
}

async function simpanData() {
    const id = document.getElementById("idCatatan").value;
    const jdl = document.getElementById("inputJudul").value;
    const isi = document.getElementById("inputIsi").value;

    if(!jdl || !isi) return alert("Judul dan Isi tidak boleh kosong!");

    const metode = id ? "PUT" : "POST";
    const url = id ? `${ALAMAT_API}/${id}` : ALAMAT_API;

    await fetch(url, {
        method: metode,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ judul: jdl, isi: isi })
    });

    tutupInput();
    ambilData();
}

async function hapusData(id) {
    if (confirm("Yakin ingin menghapus catatan ini?")) {
        await fetch(`${ALAMAT_API}/${id}`, { method: "DELETE" });
        ambilData();
    }
}

window.onclick = function(event) {
    if (event.target.className === 'popup') {
        tutupInput();
        tutupBaca();
    }
}

ambilData();