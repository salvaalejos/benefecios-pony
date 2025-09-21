document.addEventListener('DOMContentLoaded', function () {
    // Full data array to avoid truncation
    function getFullData() {
        return [
            // Section 1: Gemini
            { id: "gemini", title: "Oportunidad Única: Google AI Pro (Gemini) Gratis", category: "Beneficio de Máxima Prioridad", image: "images/gemini-logo.png", content: `<div class="border-2 border-[var(--color-urgent)] bg-yellow-900/20 p-6 rounded-2xl mb-6 shadow-lg shadow-yellow-500/10"><div class="flex items-center mb-3"><svg class="w-8 h-8 text-[var(--color-urgent)] mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg><h3 class="text-xl font-bold text-yellow-200">¡URGENTE! Fecha Límite: 3 de noviembre de 2025</h3></div><p class="text-yellow-200/90">Este es, posiblemente, uno de los beneficios más revolucionarios y de tiempo limitado. Su activación debe ser una prioridad.</p></div><h4 class="text-xl font-semibold text-white mb-2">¿Por qué es tan importante?</h4><ul class="list-disc list-inside space-y-2 text-slate-300 mb-6"><li><strong>Asistente de Programación y Lógica:</strong> Extremadamente capaz en tareas complejas.</li><li><strong>Integración Total:</strong> Se integra en Gmail, Docs, Sheets y Slides.</li><li><strong>Investigación Potenciada:</strong> Resume documentos, extrae ideas y acelera la investigación.</li></ul>`, activation: { steps: ["Haz click en el botón de abajo", "Iniciar sesión con cuenta de Google (recomendado institucional).", "Seguir los pasos necesarios que te indiquen"], link: "https://gemini.google/students/?gl=MX&hl=es-419"}},
            // Section 2: Productivity
            { id: "productividad", title: "Herramientas Fundamentales de Productividad", isCategoryTitle: true },
            { id: "m365", title: "Microsoft 365 (Licencia A1)", isSubItem: true, image: "images/office365-logo.jpg", content: `<p class="mb-4">Acceso gratuito a las versiones web de Word, Excel, PowerPoint, etc.</p><p class="mb-4 font-semibold text-[var(--color-primary)]">Obtienes 100 GB de almacenamiento en OneDrive.</p><blockquote class="border-l-4 border-[var(--color-secondary)] pl-4 py-2 my-6 bg-slate-800 rounded-r-lg"><p class="text-slate-300 italic">"Queridos Ponys yo se que este punto ha sido el más criticado por la perdida de las apps de escritorio, intentaremos que nos aumenten la licencia, pero aún en este estado es uno de los beneficios más importantes."</p></blockquote>`, activation: { steps: ["Inicia sesión en www.office.com con tu correo institucional.", "El acceso es automático."], link: "https://www.office.com" }},
            { id: "notion", title: "Notion: El Segundo Cerebro Digital", isSubItem: true, content: `<p>Organiza tu vida académica y personal. Con tu correo institucional, obtienes el Plan Plus gratis, que incluye la IA de Notion, además con historial y cargas ilimitadas.</p>`, activation: { steps: ["Visitar Notion para Educación.", "Registrarse con el correo @morelia.tecnm.mx.", "El sistema aplicará el plan gratuito automáticamente.", "Si ya posees una cuenta en Notion puedes cambiar tu correo actual en configuraciones, por el institucional."], link: "https://www.notion.com/es/product/notion-for-education" }},
            // Section 3: ISC/ITICS
            { id: "isc-itics", title: "Arsenal del Ingeniero de Software (ISC & ITICS)", isCategoryTitle: true },
            { id: "jetbrains", title: "JetBrains: IDEs Profesionales", isSubItem: true, image: "images/intellij-idea-logo.png", content: `<p>Licencias gratuitas y renovables para toda la suite de JetBrains (IntelliJ, PyCharm, WebStorm, etc.). Te pone al mismo nivel que un desarrollador senior.</p>`, activation: { steps: ["Ir al sitio de JetBrains para Estudiantes.", "Hacer clic en \"Apply now\" y crear una cuenta.", "Verificar tu estatus con tu correo institucional."], link: "https://www.jetbrains.com/community/education/#students" }},
            { id: "github", title: "Beneficios a través de GitHub", isSubItem: true, content: `<h4 class="text-lg font-semibold text-white mb-2">GitHub Pro y Copilot Pro</h4><p class="mb-4">Obtén GitHub Pro gratis (repositorios privados ilimitados) y acceso gratuito a GitHub Copilot Pro, el asistente de IA que sugiere código.</p><h4 class="text-lg font-semibold text-white mb-2">GitHub Student Developer Pack (GSDP)</h4><p class="mb-4">Un sinfin de cursos que te destacaran como desarrollador, como cursos en desarrollo móvil, ciberseguridad, github y muchos otros! Además un amplio paquete de ofertas que incluye:</p><ul class="list-disc list-inside space-y-2 text-slate-300"><li><strong>Microsoft Azure:</strong> $100 USD en créditos (sin tarjeta).</li><li><strong>DigitalOcean:</strong> $200 USD en créditos (requiere verificación).</li><li><strong>Namecheap:</strong> Dominio .me gratis por un año.</li></ul>`, activation: { title: "Activación del Pack y Beneficios", steps: ["Crear cuenta en GitHub y verificar tu correo @morelia.tecnm.mx.", "Ir a GitHub Education y solicitar el \"Student Developer Pack\".", "Rellenar formulario y subir prueba de estudiante (credencial)."], link: "https://education.github.com/pack" }},
            { id: "aws-educate", title: "AWS Educate", isSubItem: true, content: `<p>Portal de aprendizaje de Amazon Web Services. <strong class="text-yellow-300">No se necesita correo institucional ni tarjeta de crédito</strong>.</p>`, activation: { steps: [ "Visita AWS Educate y regístrate con cualquier correo." ], link: "https://aws.amazon.com/education/awseducate/" }},
            // Section 4: Industrial Eng
            { id: "industrial", title: "Ingeniería Industrial", isCategoryTitle: true },
            { id: "autodesk-industrial", title: "Autodesk Suite (AutoCAD, Fusion 360)", isSubItem: true, image: "images/autodesk.png", content: "<p>Indispensables para diseño de layouts de planta, distribución de maquinaria y simulación de procesos.</p>", activation: { steps: [ "Visitar el portal educativo de Autodesk.", "Registrarse con el correo institucional.", "Verificar tu elegibilidad (puede requerir credencial o kárdex).", "Descarga el software con licencia gratuita renovable.", "Puedes ver la guía oficial aqui abajo!" ], link: "https://www.autodesk.com/mx/support/account/education/onboarding/students-guide" }},
            { id: "ansys-industrial", title: "Ansys Student", isSubItem: true, content: "<p>Para análisis avanzados. Evalúa estrés en componentes con Ansys Mechanical y simula flujo de materiales con Ansys Fluent.</p>", activation: { steps: [ "Visitar Ansys for Students.", "Seleccionar y descargar el paquete Ansys Student.", "Ejecutar setup.exe como administrador.", "La licencia se activa automáticamente." ], link: "https://www.ansys.com/academic/students" }},
            // Section 5: Mechatronics
            { id: "mecatronica", title: "Ingeniería Mecatrónica", isCategoryTitle: true },
            { id: "autodesk-mecatronica", title: "Autodesk Suite (Inventor, Fusion 360)", isSubItem: true, image: "images/autodesk.png", content: "<p>Cruciales para diseño mecánico avanzado, integración de componentes electrónicos y diseño de PCB.</p>", activation: { title: "Activación:", steps: [ "Visitar el portal educativo de Autodesk.", "Registrarse con el correo institucional.", "Verificar tu elegibilidad (puede requerir credencial o kárdex).", "Descarga el software con licencia gratuita renovable.", "Puedes ver la guía oficial aqui abajo!" ], link: "https://www.autodesk.com/mx/support/account/education/onboarding/students-guide" }},
            { id: "ansys-mecatronica", title: "Ansys Student", isSubItem: true, image: "images/ansys-logo-black-background.jpg", content: "<p>Herramienta de simulación multifísica para FEA, CFD y diseño de actuadores y sensores.</p>", activation: { title: "Activación:", steps: ["Sigue el proceso de descarga directa desde la página de Ansys. Para electromagnetismo, descarga el paquete Ansys Electronics Desktop Student."], link: "https://www.ansys.com/academic/students" }},
            { id: "siemens-nx", title: "Siemens NX Student Edition", isSubItem: true, content: "<p>Alternativa de nivel industrial para diseño y manufactura asistidos por computadora (CAD/CAM).</p>", activation: { steps: [ "Visitar la página de Siemens NX Student Edition.", "Registrarse para obtener una cuenta.", "Confirmar el correo y proceder con la descarga." ], link: "https://trials.sw.siemens.com/nx-student-edition/" }},
            // Section 6: Electronics
            { id: "electronica", title: "Ingeniería Electrónica y Semiconductores", isCategoryTitle: true },
            { id: "fusion-electronica", title: "Autodesk Fusion 360", isSubItem: true, image: "images/autodesk.png", content: "<p>Esencial para el diseño de placas de circuito impreso (PCB) y el layout de componentes.</p>", activation: { title: "Activación:", steps: [ "Visitar el portal educativo de Autodesk.", "Registrarse con el correo institucional.", "Verificar tu elegibilidad (puede requerir credencial o kárdex).", "Descarga el software con licencia gratuita renovable.", "Puedes ver la guía oficial aqui abajo!" ], link: "https://www.autodesk.com/mx/support/account/education/onboarding/students-guide" }},
            { id: "ansys-electronica", title: "Ansys Electronics Desktop Student", isSubItem: true, content: "<p>Herramienta principal para diseño y simulación de antenas, circuitos de RF y dispositivos semiconductores.</p>", activation: { steps: [ "Visitar Ansys for Students.", "Seleccionar y descargar el paquete Ansys Electronics Desktop Student.", "La licencia se activa automáticamente." ], link: "https://www.ansys.com/academic/students" }},
            // Section 7: Materials
            { id: "materiales", title: "Ingeniería en Materiales", isCategoryTitle: true },
            { id: "autodesk-materiales", title: "Autodesk Suite (Inventor, Fusion 360)", isSubItem: true, image: "images/autodesk.png", content: "<p>Para diseño de componentes y preparación de modelos para manufactura y análisis.</p>", activation: { title: "Activación:", steps: [ "Visitar el portal educativo de Autodesk.", "Registrarse con el correo institucional.", "Verificar tu elegibilidad (puede requerir credencial o kárdex).", "Descarga el software con licencia gratuita renovable.", "Puedes ver la guía oficial aqui abajo!" ], link: "https://www.autodesk.com/mx/support/account/education/onboarding/students-guide" }},
            { id: "ansys-materiales", title: "Ansys Mechanical", isSubItem: true, content: "<p>Herramienta clave para la simulación de propiedades mecánicas y térmicas de materiales.</p>", activation: { title: "Activación:", steps: ["Sigue el mismo proceso que en Ingeniería Industrial para Ansys."], link: "https://www.ansys.com/academic/students" }},
            { id: "opensource-materiales", title: "Software de Código Abierto", isSubItem: true, content: "<p>Para estudios avanzados, herramientas como <strong>Quantum ESPRESSO</strong> y <strong>VESTA</strong> son poderosas y gratuitas.</p>", activation: { title: "Activación:", steps: [ "<strong>VESTA:</strong> Descarga directa desde su sitio oficial.", "<strong>Quantum ESPRESSO:</strong> Requiere registro para descargar código fuente y compilarlo." ], link: "https://jp-minerals.org/vesta/en/download.html", link2: "https://www.quantum-espresso.org/" }},
            // Section 8: Biomedical/Biochemical
            { id: "biomedica-bioquimica", title: "Ing. Biomédica y Bioquímica", isCategoryTitle: true },
            { id: "bioinformatica", title: "Software de Bioinformática", isSubItem: true, content: "<p>Herramientas como <strong>BLAST, Biopython, GROMACS</strong> son fundamentales y en su mayoría de código abierto.</p>", activation: { title: "Activación:", steps: ["Se descargan de sus sitios oficiales o se instalan vía gestores de paquetes."] } },
            { id: "modelado-molecular", title: "Software de Modelado Molecular", isSubItem: true, content: "<p><strong>Avogadro, Jmol</strong> (código abierto) y <strong>BIOVIA Discovery Studio Visualizer</strong> (gratuito para academia) para construir y analizar moléculas en 3D.</p>", activation: { title: "Activación:", steps: ["Son descargas directas desde sus sitios oficiales."] } },
            // Section 10: Lifestyle
            { id: "descuentos", title: "Descuentos y Estilo de Vida", isCategoryTitle: true },
            { id: "tech-streaming", title: "Tecnología y Streaming", isSubItem: true, content: `<ul class="list-disc list-inside space-y-3"><li><strong>Hardware:</strong> Apple y Samsung tienen tiendas educativas.</li><li><strong>Spotify Premium:</strong> Mitad de precio aprox.</li><li><strong>Apple Music:</strong> Descuento similar, pero <strong class="text-green-300">incluye Apple TV+ gratis</strong>.</li><li><strong class="text-red-400">YouTube Premium:</strong> YouTube y Music sin anuncios a precio reducido.</li></ul>`, activation: { title: "Activación:", steps: ["Visita las páginas de educación de cada marca y verifica tu estatus."] } },
            { id: "aprendizaje", title: "Aprendizaje Continuo", isSubItem: true, content: `<ul class="list-disc list-inside space-y-2"><li><strong>Platzi:</strong> Precio especial en plan anual.</li><li><strong>Crehana:</strong> Cupones de descuento constantes.</li><li><strong>Coursera:</strong> Proximamente (Se vienen cositas)</li></ul>`, activation: { title: "Activación:", steps: ["Busca la sección para estudiantes en sus sitios y valida con tu correo."] } },
            { id: "credencial", title: "La Credencial de Estudiante", isSubItem: true, content: `<p class="mb-4">Tu credencial física es una herramienta de ahorro poderosa.</p><ul class="list-disc list-inside space-y-2"><li><strong>Transporte:</strong> 50% de descuento en autobuses en vacaciones.</li><li><strong>Cultura:</strong> Acceso gratuito o con descuento a museos.</li><li><strong>Cine:</strong> Precios especiales en Cinépolis y Cinemex. <br> Recientemente Cinepolis saco un combo que por $199 te incluye el boleto, 1 palomitas grandes, 1 refresco grande solo mostrando tu credencial de estudiante! De hecho hay un <a href="https://www.instagram.com/reel/DOZSOn1Evgt/?utm_source=ig_web_copy_link" class="text-red-300" target="_blank">tiktok</a> que lo explica. 🤓👆</li></ul>`, activation: { title: "Activación:", steps: ["Mantén tu credencial fisica vigente sellandola en el edifio A 😉"] } }
        ];
    }

    const allSectionsData = getFullData();
    const mainContent = document.getElementById('main-content');
    const desktopToc = document.getElementById('desktop-toc');
    const mobileTocList = document.getElementById('mobile-toc-list');

    let currentCategoryWrapper = null;

    allSectionsData.forEach(section => {
        let tocItemHtml = '';
        if (section.isCategoryTitle) {
            if (currentCategoryWrapper) mainContent.appendChild(currentCategoryWrapper);
            currentCategoryWrapper = document.createElement('div');
            currentCategoryWrapper.className = 'bg-slate-900/40 rounded-3xl p-4 sm:p-6';
            const titleHtml = `<h2 id="${section.id}" class="text-3xl font-bold text-solid-primary mb-6 border-b-2 border-slate-700 pb-2">${section.title}</h2>`;
            currentCategoryWrapper.innerHTML = titleHtml;
            tocItemHtml = `<li><a href="#${section.id}" class="toc-link block font-bold text-[var(--color-primary)] py-1.5 px-3 rounded-md transition-all duration-200">${section.title}</a></li>`;
        } else {
            if (!currentCategoryWrapper) {
                currentCategoryWrapper = document.createElement('div');
                currentCategoryWrapper.className = 'bg-slate-900/40 rounded-3xl p-4 sm:p-6';
            }
            const imageHtml = section.image ? `<div class="w-full lg:w-2/5 flex-shrink-0 mb-6 lg:mb-0"><img src="${section.image}" alt="Imagen de ${section.title}" class="rounded-lg shadow-lg w-full object-cover"></div>` : '';
            const contentFlexDirection = imageHtml ? 'lg:flex-row' : 'flex-col';
            const sectionElement = document.createElement('section');
            sectionElement.id = section.id;
            sectionElement.className = "scroll-mt-20 mb-10 bg-slate-800/50 p-6 sm:p-8 rounded-2xl border border-slate-700 hover:border-[var(--color-primary)]/50 transition-colors duration-300";
            sectionElement.innerHTML = `
                        <div class="flex flex-col ${contentFlexDirection} gap-8 items-center">
                            ${imageHtml}
                            <div class="w-full">
                                <h3 class="text-2xl font-bold text-white mb-4">${section.title}</h3>
                                ${section.content ? `<div class="prose prose-invert max-w-none text-slate-300 mb-6">${section.content}</div>` : ''}
                            </div>
                        </div>
                        ${section.activation ? `
                        <div class="mt-6 border-t border-slate-700 pt-6">
                            <h4 class="text-lg font-semibold text-[var(--color-primary)] mb-3">${section.activation.title || 'Paso a Paso para la Activación:'}</h4>
                            <ol class="list-decimal list-inside space-y-2 text-slate-400 mb-6">${section.activation.steps.map(step => `<li>${step}</li>`).join('')}</ol>
                            ${section.activation.link ? `<a href="${section.activation.link}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center bg-[var(--color-primary)] text-white font-bold px-5 py-2.5 rounded-lg hover:bg-sky-600 focus:outline-none focus:ring-4 focus:ring-[var(--color-primary)]/50 transition-all duration-300 transform hover:scale-105">Ir al Sitio<svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg></a>` : ''}
                            ${section.activation.link2 ? `<a href="${section.activation.link2}" target="_blank" rel="noopener noreferrer" class="ml-4 inline-flex items-center bg-slate-600 text-white font-semibold px-5 py-2.5 rounded-lg hover:bg-slate-700">Sitio Secundario<svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg></a>` : ''}
                        </div>` : ''}
                    `;
            currentCategoryWrapper.appendChild(sectionElement);
            const paddingClass = section.isSubItem ? 'pl-8' : 'pl-3';
            tocItemHtml = `<li><a href="#${section.id}" class="toc-link block py-1.5 rounded-md transition-all duration-200 hover:bg-slate-700/50 hover:text-white ${paddingClass}">${section.title}</a></li>`;
        }
        desktopToc.innerHTML += tocItemHtml;
        mobileTocList.innerHTML += tocItemHtml;
    });
    if (currentCategoryWrapper) mainContent.appendChild(currentCategoryWrapper);

    // --- Event Listeners and Observers ---
    // Scrollspy
    const allSections = document.querySelectorAll('section[id], h2[id]');
    const tocLinks = document.querySelectorAll('.toc-link');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const id = entry.target.getAttribute('id');
            const links = document.querySelectorAll(`.toc-link[href="#${id}"]`);
            if (entry.isIntersecting && entry.intersectionRatio > 0.1) {
                tocLinks.forEach(l => l.classList.remove('active'));
                links.forEach(link => link.classList.add('active'));
            }
        });
    }, { rootMargin: "-20% 0px -60% 0px", threshold: 0.2 });
    allSections.forEach(section => observer.observe(section));

    // Mobile TOC toggle
    const tocToggle = document.getElementById('toc-toggle');
    const mobileToc = document.getElementById('mobile-toc');
    tocToggle.addEventListener('click', () => mobileToc.classList.toggle('hidden'));
    mobileTocList.addEventListener('click', (e) => { if(e.target.tagName === 'A') mobileToc.classList.add('hidden'); });

    // Desktop TOC Collapse/Expand
    const tocContainer = document.getElementById('desktop-toc-container');
    const collapseBtn = document.getElementById('collapse-toc-btn');
    const expandBtn = document.getElementById('expand-toc-btn');
    collapseBtn.addEventListener('click', () => tocContainer.classList.add('is-collapsed'));
    expandBtn.addEventListener('click', () => tocContainer.classList.remove('is-collapsed'));
});