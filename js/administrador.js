/* ====================================
   ADMINISTRADOR.JS - Módulo Administrador
   ==================================== */

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('dashboard-administrador')) {
        checkRole(['administrador']);
        updateUserInfo();
        loadAdminStats();
    }
});

// Cargar estadísticas del administrador
function loadAdminStats() {
    const usuarios = StorageManager.getItem('usuarios') || [];
    const proyectos = StorageManager.getItem('proyectos') || [];
    
    const totalUsuarios = usuarios.length;
    const totalProyectos = proyectos.length;
    const aprobados = proyectos.filter(p => p.estado === 'aprobado').length;
    const rechazados = proyectos.filter(p => p.estado === 'rechazado').length;
    
    updateElementText('totalUsuarios', totalUsuarios);
    updateElementText('totalProyectosAdmin', totalProyectos);
    updateElementText('proyectosAprobadosAdmin', aprobados);
    updateElementText('proyectosRechazadosAdmin', rechazados);
}

// Mostrar gestión de usuarios
function mostrarGestionUsuarios(e) {
    if (e) e.preventDefault();
    
    document.getElementById('dashboardView').style.display = 'none';
    document.getElementById('reportesView').style.display = 'none';
    document.getElementById('gestionUsuariosView').style.display = 'block';
    
    cargarTablaUsuarios();
}

// Mostrar reportes
function mostrarReportes(e) {
    if (e) e.preventDefault();
    
    document.getElementById('dashboardView').style.display = 'none';
    document.getElementById('gestionUsuariosView').style.display = 'none';
    document.getElementById('reportesView').style.display = 'block';
    
    cargarReportesProyectos();
}

// Cargar tabla de usuarios (BOTONES CENTRADOS Y UNIFORMES)
function cargarTablaUsuarios() {
    const usuarios = StorageManager.getItem('usuarios') || [];
    const tbody = document.getElementById('usuariosTableBody');

    if (!tbody) return;

    tbody.innerHTML = usuarios.map(usuario => `
        <tr>
            <td style="vertical-align: middle;">${usuario.nombre}</td>
            <td style="vertical-align: middle;">${usuario.apellido}</td>
            <td style="vertical-align: middle;">${usuario.email}</td>
            <td style="vertical-align: middle;">${getRolBadge(usuario.rol)}</td>
            <td style="vertical-align: middle;">${formatDateShort(usuario.fechaCreacion)}</td>
            <td style="vertical-align: middle;">
                ${usuario.rol !== 'administrador' ? 
                    `<div style="display:flex; gap:5px; align-items:center;">
                        <!-- BOTÓN EDITAR (Amarillo) -->
                        <button onclick="editarUsuario('${usuario.id}')" title="Editar" 
                            style="
                                background: #FFC107; 
                                color: white; 
                                border: none; 
                                width: 32px; 
                                height: 32px; 
                                border-radius: 4px; 
                                cursor: pointer; 
                                display: inline-flex; 
                                align-items: center; 
                                justify-content: center;
                                font-size: 16px;
                                transition: all 0.2s ease;
                            ">
                            ✏️
                        </button>

                        <!-- BOTÓN ELIMINAR (Rojo) -->
                        <button onclick="eliminarUsuario('${usuario.id}')" title="Eliminar"
                            style="
                                background: #F44336; 
                                color: white; 
                                border: none; 
                                width: 32px; 
                                height: 32px; 
                                border-radius: 4px; 
                                cursor: pointer; 
                                display: inline-flex; 
                                align-items: center; 
                                justify-content: center;
                                font-size: 16px;
                                transition: all 0.2s ease;
                            ">
                            🗑️
                        </button>
                    </div>` : 
                    '<span style="color: #ccc;">-</span>'
                }
            </td>
        </tr>
    `).join('');
}

// Cargar reportes de proyectos
function cargarReportesProyectos() {
    const proyectos = StorageManager.getItem('proyectos') || [];
    const tbody = document.getElementById('reportesProyectosBody');
    
    if (!tbody) return;
    
    if (proyectos.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 40px; color: #718096;">No hay proyectos registrados</td></tr>';
        return;
    }
    
    tbody.innerHTML = proyectos.map(proyecto => `
        <tr>
            <td>${proyecto.titulo}</td>
            <td>${getCategoryName(proyecto.categoria)}</td>
            <td>${proyecto.investigadorNombre}</td>
            <td>${getStatusBadge(proyecto.estado)}</td>
            <td>${formatDateShort(proyecto.fechaCreacion)}</td>
        </tr>
    `).join('');
}

// Mostrar modal crear usuario
function mostrarModalCrearUsuario() {
    const modal = document.getElementById('modalCrearUsuario');
    if (modal) {
        modal.classList.add('active');
        modal.style.display = 'flex';
    }
    
    // Setup form
    const form = document.getElementById('formCrearUsuario');
    if (form) {
        form.addEventListener('submit', handleCrearUsuario);
    }
    
    // Setup email generation
    const nombreInput = document.getElementById('nombre');
    const apellidoInput = document.getElementById('apellido');
    
    if (nombreInput && apellidoInput) {
        nombreInput.addEventListener('input', generateEmail);
        apellidoInput.addEventListener('input', generateEmail);
    }
}

// Cerrar modal crear usuario
function cerrarModalCrearUsuario() {
    const modal = document.getElementById('modalCrearUsuario');
    const form = document.getElementById('formCrearUsuario');
    
    if (modal) {
        modal.classList.remove('active');
        modal.style.display = 'none';
    }
    
    if (form) {
        form.reset();
        document.getElementById('emailGenerado').value = '@institutocajas.edu.pe';
    }
}

// Función auxiliar: limpia tildes y caracteres raros
function limpiarTexto(txt) {
    return txt
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "") // quita tildes
        .replace(/[^a-z\s]/g, "");       // solo letras y espacios
}

// Generar correo con estructura:
// 1ra letra del primer nombre + apellido paterno + inicial apellido materno
// Ej: "Lourdes Lidia" + "Cardenas Perez" -> lcardenasp@institutocajas.edu.pe
function generarCorreoInstituto(nombre, apellidos) {
    const nombreLimpio = limpiarTexto(nombre).trim();
    const apellidosLimpios = limpiarTexto(apellidos).trim();

    if (!nombreLimpio || !apellidosLimpios) return '@institutocajas.edu.pe';

    const partesNombre = nombreLimpio.split(/\s+/);
    const partesApellidos = apellidosLimpios.split(/\s+/);

    const inicialNombre = partesNombre[0]?.[0] || '';
    const apellidoPaterno = partesApellidos[0] || '';
    const inicialApellidoMaterno = partesApellidos.length > 1 
        ? partesApellidos[partesApellidos.length - 1][0]
        : '';

    return `${inicialNombre}${apellidoPaterno}${inicialApellidoMaterno}@institutocajas.edu.pe`;
}

// Generar email automáticamente (para el input)
function generateEmail() {
    const nombre = document.getElementById('nombre').value;
    const apellido = document.getElementById('apellido').value;
    const emailField = document.getElementById('emailGenerado');

    emailField.value = generarCorreoInstituto(nombre, apellido);
}

// Manejar creación de usuario
function handleCrearUsuario(e) {
    e.preventDefault();
    
    const nombre = document.getElementById('nombre').value.trim();
    const apellido = document.getElementById('apellido').value.trim();
    const password = document.getElementById('password').value;
    const rol = document.getElementById('rol').value;

    // Validaciones
    if (!nombre || !apellido || !password || !rol) {
        showNotification('Por favor, completa todos los campos', 'warning');
        return;
    }
    
    if (password.length < 6) {
        showNotification('La contraseña debe tener al menos 6 caracteres', 'warning');
        return;
    }

    // Aquí usamos la misma lógica del correo
    const email = generarCorreoInstituto(nombre, apellido);


    // Verificar si el email ya existe
    const usuarios = StorageManager.getItem('usuarios') || [];
    const emailExists = usuarios.some(u => u.email === email);
    
    if (emailExists) {
        showNotification('Ya existe un usuario con ese email', 'error');
        return;
    }
    
    // Crear nuevo usuario
    const nuevoUsuario = {
        id: generateId(),
        nombre: nombre,
        apellido: apellido,
        email: email,
        password: password,
        rol: rol,
        fechaCreacion: new Date().toISOString()
    };
    
    usuarios.push(nuevoUsuario);
    StorageManager.setItem('usuarios', usuarios);
    
    showNotification('Usuario creado exitosamente', 'success');
    cerrarModalCrearUsuario();
    cargarTablaUsuarios();
    loadAdminStats();
}

// Eliminar usuario
function eliminarUsuario(userId) {
    if (!confirmAction('¿Estás seguro de que deseas eliminar este usuario?')) {
        return;
    }
    
    const usuarios = StorageManager.getItem('usuarios') || [];
    const usuariosFiltrados = usuarios.filter(u => u.id != userId);
    
    StorageManager.setItem('usuarios', usuariosFiltrados);
    
    showNotification('Usuario eliminado correctamente', 'success');
    cargarTablaUsuarios();
    loadAdminStats();
}

// Función auxiliar
function updateElementText(id, text) {
    const element = document.getElementById(id);
    if (element) {
        element.textContent = text;
    }
}

// Exportar funciones
window.mostrarGestionUsuarios = mostrarGestionUsuarios;
window.mostrarReportes = mostrarReportes;
window.mostrarModalCrearUsuario = mostrarModalCrearUsuario;
window.cerrarModalCrearUsuario = cerrarModalCrearUsuario;
window.generateEmail = generateEmail;
window.eliminarUsuario = eliminarUsuario;

/* ===========================================================
   FUNCIONES DE EDICIÓN DE USUARIO
   =========================================================== */

function editarUsuario(userId) {
    // 1. Limpiar modales previos
    const existente = document.getElementById('modalEditarUsuario');
    if (existente) existente.remove();

    const usuarios = StorageManager.getItem('usuarios') || [];
    const usuario = usuarios.find(u => u.id === userId);

    if (!usuario) {
        showNotification('Usuario no encontrado', 'error');
        return;
    }

    // 2. HTML del Modal de Edición (ESTILIZADO)
    const modalHTML = `
        <div id="modalEditarUsuario" class="modal active" style="display: flex; align-items: center; justify-content: center; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); z-index: 1000;">
            <div class="modal-content" style="background: white; padding: 25px; border-radius: 8px; width: 100%; max-width: 500px; box-shadow: 0 4px 15px rgba(0,0,0,0.2);">
                
                <div class="modal-header" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; border-bottom: 1px solid #eee; padding-bottom: 10px;">
                    <h3 style="margin: 0; color: #333;">✏️ Editar Usuario</h3>
                    <button type="button" onclick="document.getElementById('modalEditarUsuario').remove()" style="background: none; border: none; font-size: 20px; cursor: pointer; color: #666;">&times;</button>
                </div>

                <form id="formEditarUsuario">
                    <input type="hidden" id="edit_userId" value="${usuario.id}">
                    
                    <div class="form-group" style="margin-bottom: 15px;">
                        <label style="display: block; margin-bottom: 5px; font-weight: 600; color: #444;">Nombre</label>
                        <input type="text" id="edit_nombre" class="form-control" value="${usuario.nombre}" required style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 5px; box-sizing: border-box;">
                    </div>

                    <div class="form-group" style="margin-bottom: 15px;">
                        <label style="display: block; margin-bottom: 5px; font-weight: 600; color: #444;">Apellidos</label>
                        <input type="text" id="edit_apellido" class="form-control" value="${usuario.apellido}" required style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 5px; box-sizing: border-box;">
                    </div>

                    <div class="form-group" style="margin-bottom: 15px;">
                        <label style="display: block; margin-bottom: 5px; font-weight: 600; color: #444;">Correo Institucional</label>
                        <input type="text" id="edit_email" class="form-control" value="${usuario.email}" readonly style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 5px; box-sizing: border-box; background: #f0f2f5; color: #666;">
                    </div>

                    <div class="form-group" style="margin-bottom: 15px;">
                        <label style="display: block; margin-bottom: 5px; font-weight: 600; color: #444;">Rol</label>
                        <select id="edit_rol" class="form-control" required style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 5px; box-sizing: border-box; background: white;">
                            <option value="investigador" ${usuario.rol === 'investigador' ? 'selected' : ''}>Investigador</option>
                            <option value="evaluador" ${usuario.rol === 'evaluador' ? 'selected' : ''}>Evaluador</option>
                            <option value="administrador" ${usuario.rol === 'administrador' ? 'selected' : ''}>Administrador</option>
                        </select>
                    </div>

                    <div class="form-group" style="margin-bottom: 25px;">
                        <label style="display: block; margin-bottom: 5px; font-weight: 600; color: #444;">Contraseña <small style="color: #888; font-weight: normal;">(Opcional)</small></label>
                        <input type="password" id="edit_password" class="form-control" placeholder="Nueva contraseña..." style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 5px; box-sizing: border-box;">
                    </div>

                    <!-- BOTONES ESTILIZADOS -->
                    <div class="modal-footer" style="display: flex; justify-content: flex-end; gap: 10px; border-top: 1px solid #eee; padding-top: 15px;">
                        
                        <button type="button" onclick="document.getElementById('modalEditarUsuario').remove()" 
                            style="
                                background: #e0e0e0; 
                                color: #333; 
                                border: none; 
                                padding: 10px 20px; 
                                border-radius: 6px; 
                                cursor: pointer; 
                                font-weight: 600;
                                font-size: 14px;
                            ">
                            Cancelar
                        </button>

                        <button type="submit" 
                            style="
                                background: #1a237e; /* Azul oscuro profesional */
                                color: white; 
                                border: none; 
                                padding: 10px 20px; 
                                border-radius: 6px; 
                                cursor: pointer; 
                                font-weight: 600;
                                font-size: 14px;
                                display: flex;
                                align-items: center;
                                gap: 8px; /* Espacio entre icono y texto */
                            ">
                            <span>💾</span> Guardar Cambios
                        </button>
                    </div>
                </form>
            </div>
        </div>
    `;

    // 3. Insertar en el DOM
    const div = document.createElement('div');
    div.innerHTML = modalHTML;
    document.body.appendChild(div.firstElementChild);

    // 4. Lógica de auto-generación de email
    const inputNombre = document.getElementById('edit_nombre');
    const inputApellido = document.getElementById('edit_apellido');

    const actualizarEmail = () => {
        const nom = inputNombre.value.trim().toLowerCase();
        const ape = inputApellido.value.trim().toLowerCase();
        const emailField = document.getElementById('edit_email');
        const DOMINIO = "@institutocajas.edu.pe";

        if (nom && ape) {
            const listaNombres = nom.split(/\s+/);
            const letraNombre = listaNombres[0].charAt(0);

            const listaApellidos = ape.split(/\s+/);
            const primerApellido = listaApellidos[0];
            
            let letraSegundoApellido = '';
            if (listaApellidos.length > 1) {
                letraSegundoApellido = listaApellidos[1].charAt(0);
            }
            emailField.value = `${letraNombre}${primerApellido}${letraSegundoApellido}${DOMINIO}`;
        }
    };

    inputNombre.addEventListener('input', actualizarEmail);
    inputApellido.addEventListener('input', actualizarEmail);

    // 5. Manejar Submit
    document.getElementById('formEditarUsuario').addEventListener('submit', handleGuardarEdicion);
}