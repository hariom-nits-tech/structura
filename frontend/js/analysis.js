document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("beam-form");

    const areaEl = document.getElementById("result-area");
    const totalLoadEl = document.getElementById("result-total-load");
    const raEl = document.getElementById("result-ra");
    const rbEl = document.getElementById("result-rb");
    const maxMomentEl = document.getElementById("result-max-moment");

    if (!form) return;

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const beamInput = {
            length: Number(document.getElementById("length").value),
            width: Number(document.getElementById("width").value),
            depth: Number(document.getElementById("depth").value),
            udl: Number(document.getElementById("udl").value)
        };

        const results = analyzeBeam(beamInput);

        areaEl.textContent = `${results.area} m²`;
        totalLoadEl.textContent = `${results.totalLoad} kN`;
        raEl.textContent = `${results.RA} kN`;
        rbEl.textContent = `${results.RB} kN`;
        maxMomentEl.textContent = `${results.maxMoment} kN·m`;
    });
});