import React, { useState } from 'react';
import {
  FileText, Save, Printer, ClipboardList,
  Activity, Users, Ruler, Hammer, Wind, Sun,
  Speaker, Zap, Thermometer, Eye, Layout, ShieldAlert, Camera, CheckSquare, Baby, Accessibility, Globe
} from 'lucide-react';
import { translations } from './translations';

const App = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('app-riesgos-lang') || 'es';
    } catch {
      return 'es';
    }
  });

  // Función de traducción
  const t = (key) => (translations[lang] && translations[lang][key]) || key;

  // Cambiar idioma con persistencia
  const changeLang = (newLang) => {
    setLang(newLang);
    try {
      localStorage.setItem('app-riesgos-lang', newLang);
    } catch {
      /* localStorage no disponible */
    }
  };
  
  const [formData, setFormData] = useState({
    // 1. Datos Generales
    fecha: new Date().toISOString().split('T')[0],
    macroproceso: '',
    subproceso: '',
    puestoTrabajo: '',
    evaluador: '',
    
    // 2. Identificación de Trabajadores
    numVarones: '',
    numMujeres: '',
    sensibles: false,
    discapacitados: false,
    gestantes: false,

    // 2.1 Módulos Específicos (Población Vulnerable)
    evalGestante: {
      quimicos: false,
      radiaciones: false,
      biologicos: false,
      esfuerzoCarga: false,
      bipedestacion: false,
      vibraciones: false,
      nocturno: false,
      detalles: ''
    },
    evalDiscapacidad: {
      tipo: '',
      barrerasAcceso: false,
      mobiliarioInadecuado: false,
      sinEvacuacionAdaptada: false,
      detalles: ''
    },
    
    // 3. Tareas y Puesto
    tareasPrincipales: '',
    tareasSecundarias: '',
    tareasNoRutinarias: '',
    dimAncho: '',
    dimLargo: '',
    dimAlto: '',
    herramientas: '',
    equipos: '',

    // 4. Ambiente Físico
    iluminacion: { tipo: '', nivel: '' },
    ruido: { presente: false, tipo: '', conversacion: '', exposicion: '', decibeles: '' },
    polvo: { presente: false, tipo: '', fuente: '', nivel: '' },
    vibraciones: { presente: false, tipo: '', nivel: '' },
    calor: { presente: false, fuente: '', riesgo: '' },
    frio: { presente: false, riesgo: '' },
    ventilacion: { tipo: '', calidad: '' },
    demandaVisual: { presente: false, tarea: '' },
    radiaciones: { tipo: 'Ninguna' },

    // 5. Ergonomía
    ergoPosturas: { presente: false, detalles: [] },
    ergoCargas: { presente: false, tipo: '' },
    ergoManos: { presente: false, detalles: [] },
    ergoRepetitivo: { presente: false, detalles: [] },
    ergoImpacto: { presente: false, detalles: [] },
    ergoVibracion: { presente: false, nivel: '' },

    // 6. Jerarquía de Controles
    ctrlEliminacion: '',
    ctrlSustitucion: '',
    ctrlIngenieria: '',
    ctrlAdministrativo: '',
    ctrlEpp: '',

    // 7. Cierre
    conclusiones: '',
    recomendaciones: '',

    // 8. Evidencias
    fotos: []
  });

  const updateField = (section, field, value) => {
    if (section) {
      setFormData(prev => ({
        ...prev,
        [section]: { ...prev[section], [field]: value }
      }));
    } else {
      setFormData(prev => ({ ...prev, [field]: value }));
    }
  };

  const handlePhotoUpload = (e) => {
    if (e.target.files) {
      const newPhotos = Array.from(e.target.files).map(file => ({
        url: URL.createObjectURL(file),
        name: file.name
      }));
      setFormData(prev => ({ ...prev, fotos: [...prev.fotos, ...newPhotos] }));
    }
  };

  const removePhoto = (indexToRemove) => {
    setFormData(prev => ({
      ...prev,
      fotos: prev.fotos.filter((_, index) => index !== indexToRemove)
    }));
  };

  const toggleErgoDetail = (field, item) => {
    const list = formData[field].detalles;
    const newList = list.includes(item) ? list.filter(d => d !== item) : [...list, item];
    updateField(null, field, { ...formData[field], detalles: newList });
  };

  // --- NAVEGACIÓN TABS ---
  const Tabs = () => (
    <div className="flex overflow-x-auto bg-white border-b sticky top-0 z-10 shadow-sm no-scrollbar scroll-smooth">
      <button onClick={() => setActiveTab('general')} className={`flex-shrink-0 p-4 font-medium text-sm flex items-center gap-2 border-b-2 ${activeTab === 'general' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500'}`}><ClipboardList size={18} /> {t('tabDatos')}</button>
      <button onClick={() => setActiveTab('tareas')} className={`flex-shrink-0 p-4 font-medium text-sm flex items-center gap-2 border-b-2 ${activeTab === 'tareas' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500'}`}><Hammer size={18} /> {t('tabTareas')}</button>
      <button onClick={() => setActiveTab('fisico')} className={`flex-shrink-0 p-4 font-medium text-sm flex items-center gap-2 border-b-2 ${activeTab === 'fisico' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500'}`}><Sun size={18} /> {t('tabFisico')}</button>
      <button onClick={() => setActiveTab('ergonomia')} className={`flex-shrink-0 p-4 font-medium text-sm flex items-center gap-2 border-b-2 ${activeTab === 'ergonomia' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500'}`}><Activity size={18} /> {t('tabErgo')}</button>
      <button onClick={() => setActiveTab('controles')} className={`flex-shrink-0 p-4 font-medium text-sm flex items-center gap-2 border-b-2 ${activeTab === 'controles' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500'}`}><ShieldAlert size={18} /> {t('tabControles')}</button>
      <button onClick={() => setActiveTab('evidencias')} className={`flex-shrink-0 p-4 font-medium text-sm flex items-center gap-2 border-b-2 ${activeTab === 'evidencias' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500'}`}><Camera size={18} /> {t('tabFotos')}</button>
      <button onClick={() => setActiveTab('cierre')} className={`flex-shrink-0 p-4 font-medium text-sm flex items-center gap-2 border-b-2 ${activeTab === 'cierre' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500'}`}><CheckSquare size={18} /> {t('tabCierre')}</button>
      <button onClick={() => setActiveTab('reporte')} className={`flex-shrink-0 p-4 font-medium text-sm flex items-center gap-2 border-b-2 ml-auto ${activeTab === 'reporte' ? 'border-green-600 text-green-600 bg-green-50' : 'border-transparent text-gray-500'}`}><FileText size={18} /> {t('tabVerReporte')}</button>
    </div>
  );

  // --- SELECTOR DE IDIOMA ---
  const LanguageSwitcher = () => (
    <div className="flex items-center gap-1 bg-blue-700/50 rounded-full p-1 backdrop-blur-sm">
      <Globe size={14} className="text-blue-200 ml-2" />
      <button
        onClick={() => changeLang('es')}
        className={`px-2.5 py-1 text-xs font-bold rounded-full transition-all ${lang === 'es' ? 'bg-white text-blue-800 shadow' : 'text-blue-100 hover:bg-blue-600'}`}
        title="Español"
      >
        ES
      </button>
      <button
        onClick={() => changeLang('en')}
        className={`px-2.5 py-1 text-xs font-bold rounded-full transition-all ${lang === 'en' ? 'bg-white text-blue-800 shadow' : 'text-blue-100 hover:bg-blue-600'}`}
        title="English"
      >
        EN
      </button>
      <button
        onClick={() => changeLang('zh')}
        className={`px-2.5 py-1 text-xs font-bold rounded-full transition-all ${lang === 'zh' ? 'bg-white text-blue-800 shadow' : 'text-blue-100 hover:bg-blue-600'}`}
        title="简体中文"
      >
        中
      </button>
    </div>
  );

  // Renderizado principal
  return (
    <div className="min-h-screen bg-gray-100 font-sans pb-24">
      <div className="bg-blue-800 text-white p-4 shadow-md">
        <div className="flex justify-between items-start gap-3">
          <div className="flex-1 min-w-0">
            <h1 className="font-bold text-lg flex items-center gap-2"><Save size={20}/> {t('appTitle')}</h1>
            <p className="text-xs text-blue-200 mt-1 truncate">{formData.macroproceso || t('nuevoRegistro')}</p>
          </div>
          <LanguageSwitcher />
        </div>
      </div>

      {activeTab !== 'reporte' && <Tabs />}

      <div className="p-4 max-w-xl mx-auto">
        
        {/* TAB: GENERAL */}
        {activeTab === 'general' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="bg-white p-4 rounded-lg shadow border-l-4 border-blue-600">
              <h3 className="font-bold text-gray-700 flex items-center gap-2 mb-4"><ClipboardList className="text-blue-600" /> {t('identificacionProceso')}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="date" className="p-2 border rounded bg-gray-50 md:col-span-2" value={formData.fecha} onChange={e => updateField(null, 'fecha', e.target.value)} />
                <input type="text" placeholder={t('macroproceso')} className="p-2 border rounded" value={formData.macroproceso} onChange={e => updateField(null, 'macroproceso', e.target.value)} />
                <input type="text" placeholder={t('subproceso')} className="p-2 border rounded" value={formData.subproceso} onChange={e => updateField(null, 'subproceso', e.target.value)} />
                <input type="text" placeholder={t('puestoTrabajo')} className="p-2 border rounded md:col-span-2 font-medium" value={formData.puestoTrabajo} onChange={e => updateField(null, 'puestoTrabajo', e.target.value)} />
                <input type="text" placeholder={t('evaluadorResponsable')} className="p-2 border rounded md:col-span-2" value={formData.evaluador} onChange={e => updateField(null, 'evaluador', e.target.value)} />
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg shadow border-l-4 border-indigo-600">
              <h3 className="font-bold text-gray-700 flex items-center gap-2 mb-4"><Users className="text-indigo-600" /> {t('trabajadoresAsignados')}</h3>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="text-xs font-bold text-gray-500">{t('numVarones')}</label>
                  <input type="number" min="0" className="w-full p-2 border rounded" value={formData.numVarones} onChange={e => updateField(null, 'numVarones', e.target.value)} />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500">{t('numMujeres')}</label>
                  <input type="number" min="0" className="w-full p-2 border rounded" value={formData.numMujeres} onChange={e => updateField(null, 'numMujeres', e.target.value)} />
                </div>
              </div>

              <div className="flex flex-wrap gap-4 text-sm bg-gray-50 p-3 rounded border">
                <label className="flex items-center gap-2 cursor-pointer text-gray-700 font-medium">
                  <input type="checkbox" className="w-5 h-5 accent-indigo-600" checked={formData.sensibles} onChange={e => updateField(null, 'sensibles', e.target.checked)} /> {t('sensibles')}
                </label>
                <label className="flex items-center gap-2 cursor-pointer text-gray-700 font-medium">
                  <input type="checkbox" className="w-5 h-5 accent-teal-600" checked={formData.discapacitados} onChange={e => updateField(null, 'discapacitados', e.target.checked)} /> {t('discapacitados')}
                </label>
                <label className="flex items-center gap-2 cursor-pointer text-gray-700 font-medium">
                  <input type="checkbox" className="w-5 h-5 accent-pink-600" checked={formData.gestantes} onChange={e => updateField(null, 'gestantes', e.target.checked)} /> {t('gestantes')}
                </label>
              </div>

              {/* MÓDULO OPCIONAL: GESTANTES (Aparece si está marcado) */}
              {formData.gestantes && (
                <div className="mt-4 p-4 border border-pink-200 bg-pink-50 rounded-lg animate-in fade-in slide-in-from-top-2">
                  <h4 className="font-bold text-pink-800 flex items-center gap-2 mb-2"><Baby size={18}/> {t('evalGestantesTitle')}</h4>
                  <p className="text-xs text-pink-700 mb-3">{t('evalGestantesDesc')}</p>

                  <div className="space-y-2 text-sm text-gray-800">
                    <label className="flex items-start gap-2 cursor-pointer">
                      <input type="checkbox" className="mt-1 accent-pink-600" checked={formData.evalGestante.quimicos} onChange={e => updateField('evalGestante', 'quimicos', e.target.checked)} />
                      <span>{t('gestQuimicos')}</span>
                    </label>
                    <label className="flex items-start gap-2 cursor-pointer">
                      <input type="checkbox" className="mt-1 accent-pink-600" checked={formData.evalGestante.radiaciones} onChange={e => updateField('evalGestante', 'radiaciones', e.target.checked)} />
                      <span>{t('gestRadiaciones')}</span>
                    </label>
                    <label className="flex items-start gap-2 cursor-pointer">
                      <input type="checkbox" className="mt-1 accent-pink-600" checked={formData.evalGestante.biologicos} onChange={e => updateField('evalGestante', 'biologicos', e.target.checked)} />
                      <span>{t('gestBiologicos')}</span>
                    </label>
                    <label className="flex items-start gap-2 cursor-pointer">
                      <input type="checkbox" className="mt-1 accent-pink-600" checked={formData.evalGestante.esfuerzoCarga} onChange={e => updateField('evalGestante', 'esfuerzoCarga', e.target.checked)} />
                      <span>{t('gestEsfuerzo')}</span>
                    </label>
                    <label className="flex items-start gap-2 cursor-pointer">
                      <input type="checkbox" className="mt-1 accent-pink-600" checked={formData.evalGestante.bipedestacion} onChange={e => updateField('evalGestante', 'bipedestacion', e.target.checked)} />
                      <span>{t('gestBipedestacion')}</span>
                    </label>
                    <label className="flex items-start gap-2 cursor-pointer">
                      <input type="checkbox" className="mt-1 accent-pink-600" checked={formData.evalGestante.vibraciones} onChange={e => updateField('evalGestante', 'vibraciones', e.target.checked)} />
                      <span>{t('gestVibraciones')}</span>
                    </label>
                    <label className="flex items-start gap-2 cursor-pointer">
                      <input type="checkbox" className="mt-1 accent-pink-600" checked={formData.evalGestante.nocturno} onChange={e => updateField('evalGestante', 'nocturno', e.target.checked)} />
                      <span>{t('gestNocturno')}</span>
                    </label>
                    <input type="text" placeholder={t('gestDetallesPlaceholder')} className="w-full mt-2 p-2 border border-pink-200 rounded text-sm" value={formData.evalGestante.detalles} onChange={e => updateField('evalGestante', 'detalles', e.target.value)} />
                  </div>
                </div>
              )}

              {/* MÓDULO OPCIONAL: DISCAPACITADOS (Aparece si está marcado) */}
              {formData.discapacitados && (
                <div className="mt-4 p-4 border border-teal-200 bg-teal-50 rounded-lg animate-in fade-in slide-in-from-top-2">
                  <h4 className="font-bold text-teal-800 flex items-center gap-2 mb-2"><Accessibility size={18}/> {t('evalDiscapTitle')}</h4>
                  <p className="text-xs text-teal-700 mb-3">{t('evalDiscapDesc')}</p>

                  <div className="space-y-3 text-sm text-gray-800">
                    <select className="w-full p-2 border border-teal-200 rounded focus:ring-teal-500" value={formData.evalDiscapacidad.tipo} onChange={e => updateField('evalDiscapacidad', 'tipo', e.target.value)}>
                      <option value="">{t('discapTipoPlaceholder')}</option>
                      <option value="Física o Motora">{t('discapFisica')}</option>
                      <option value="Sensorial - Visual">{t('discapVisual')}</option>
                      <option value="Sensorial - Auditiva">{t('discapAuditiva')}</option>
                      <option value="Intelectual / Mental">{t('discapIntelectual')}</option>
                      <option value="Otra">{t('discapOtra')}</option>
                    </select>

                    <label className="flex items-start gap-2 cursor-pointer">
                      <input type="checkbox" className="mt-1 accent-teal-600" checked={formData.evalDiscapacidad.barrerasAcceso} onChange={e => updateField('evalDiscapacidad', 'barrerasAcceso', e.target.checked)} />
                      <span><b>{t('discapBarreras')}</b>{t('discapBarrerasResto')}</span>
                    </label>
                    <label className="flex items-start gap-2 cursor-pointer">
                      <input type="checkbox" className="mt-1 accent-teal-600" checked={formData.evalDiscapacidad.mobiliarioInadecuado} onChange={e => updateField('evalDiscapacidad', 'mobiliarioInadecuado', e.target.checked)} />
                      <span><b>{t('discapMobiliario')}</b>{t('discapMobiliarioResto')}</span>
                    </label>
                    <label className="flex items-start gap-2 cursor-pointer">
                      <input type="checkbox" className="mt-1 accent-teal-600" checked={formData.evalDiscapacidad.sinEvacuacionAdaptada} onChange={e => updateField('evalDiscapacidad', 'sinEvacuacionAdaptada', e.target.checked)} />
                      <span><b>{t('discapEvacuacion')}</b>{t('discapEvacuacionResto')}</span>
                    </label>
                    <input type="text" placeholder={t('discapDetallesPlaceholder')} className="w-full mt-2 p-2 border border-teal-200 rounded text-sm" value={formData.evalDiscapacidad.detalles} onChange={e => updateField('evalDiscapacidad', 'detalles', e.target.value)} />
                  </div>
                </div>
              )}

            </div>
          </div>
        )}

        {/* TAB: TAREAS */}
        {activeTab === 'tareas' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="bg-white p-4 rounded-lg shadow">
              <h3 className="font-bold text-gray-700 mb-2">{t('descripcionTareas')}</h3>
              <div className="space-y-3">
                <div>
                  <label className="text-xs font-bold text-gray-500">{t('tareasPrincipales')}</label>
                  <textarea rows="2" className="w-full p-2 border rounded" value={formData.tareasPrincipales} onChange={e => updateField(null, 'tareasPrincipales', e.target.value)} />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500">{t('tareasSecundarias')}</label>
                  <textarea rows="2" className="w-full p-2 border rounded" value={formData.tareasSecundarias} onChange={e => updateField(null, 'tareasSecundarias', e.target.value)} />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500">{t('tareasNoRutinarias')}</label>
                  <textarea rows="1" className="w-full p-2 border rounded" value={formData.tareasNoRutinarias} onChange={e => updateField(null, 'tareasNoRutinarias', e.target.value)} />
                </div>
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg shadow">
              <h3 className="font-bold text-gray-700 mb-1 flex items-center gap-2"><Ruler size={18}/> {t('dimensionesRecursos')}</h3>
              <p className="text-xs text-gray-500 mb-4">{t('dimensionesDesc')}</p>

              <div className="grid grid-cols-3 gap-2 mb-4">
                <div><label className="text-xs text-gray-500">{t('largo')}</label><input type="text" placeholder="Ej: 2.5" className="w-full p-2 border rounded text-sm" value={formData.dimLargo} onChange={e => updateField(null, 'dimLargo', e.target.value)} /></div>
                <div><label className="text-xs text-gray-500">{t('ancho')}</label><input type="text" placeholder="Ej: 1.8" className="w-full p-2 border rounded text-sm" value={formData.dimAncho} onChange={e => updateField(null, 'dimAncho', e.target.value)} /></div>
                <div><label className="text-xs text-gray-500">{t('alto')}</label><input type="text" placeholder="Ej: 2.2" className="w-full p-2 border rounded text-sm" value={formData.dimAlto} onChange={e => updateField(null, 'dimAlto', e.target.value)} /></div>
              </div>
              <div className="space-y-3">
                <div>
                  <label className="text-xs font-bold text-gray-500 flex items-center gap-1"><Hammer size={12}/> {t('herramientasLabel')}</label>
                  <input type="text" placeholder={t('herramientasPlaceholder')} className="w-full p-2 border rounded" value={formData.herramientas} onChange={e => updateField(null, 'herramientas', e.target.value)} />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 flex items-center gap-1"><Layout size={12}/> {t('equiposLabel')}</label>
                  <input type="text" placeholder={t('equiposPlaceholder')} className="w-full p-2 border rounded" value={formData.equipos} onChange={e => updateField(null, 'equipos', e.target.value)} />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB: FISICO */}
        {activeTab === 'fisico' && (
          <div className="space-y-4 animate-in fade-in duration-300">
            
            <div className="bg-white p-4 rounded-lg shadow border-l-4 border-red-500">
              <div className="flex justify-between items-center mb-2">
                <h4 className="font-bold text-gray-800 flex items-center gap-2"><Speaker size={18} className="text-red-500"/> {t('ruido')}</h4>
                <label className="flex items-center gap-2 text-sm cursor-pointer font-bold text-gray-600">
                  <input type="checkbox" className="w-5 h-5 accent-red-600" checked={formData.ruido.presente} onChange={e => updateField('ruido', 'presente', e.target.checked)} /> {t('expuesto')}
                </label>
              </div>
              {formData.ruido.presente && (
                <div className="grid grid-cols-1 gap-3 mt-3 pt-3 border-t">
                  <select className="p-2 border rounded text-sm" value={formData.ruido.tipo} onChange={e => updateField('ruido', 'tipo', e.target.value)}>
                    <option value="">{t('tipoRuido')}</option>
                    <option value="Continuo">{t('continuo')}</option>
                    <option value="Intermitente">{t('intermitente')}</option>
                    <option value="Impacto">{t('impacto')}</option>
                  </select>
                  <select className="p-2 border rounded text-sm" value={formData.ruido.conversacion} onChange={e => updateField('ruido', 'conversacion', e.target.value)}>
                    <option value="">{t('dificultaConv')}</option>
                    <option value="Si">{t('siDificulta')}</option>
                    <option value="No">{t('noDificulta')}</option>
                  </select>
                  <select className="p-2 border rounded text-sm" value={formData.ruido.exposicion} onChange={e => updateField('ruido', 'exposicion', e.target.value)}>
                    <option value="">{t('tiempoExposicion')}</option>
                    <option value="24 horas (80 dBA)">{t('db24h')}</option>
                    <option value="16 horas (82 dBA)">{t('db16h')}</option>
                    <option value="8 horas (85 dBA)">{t('db8h')}</option>
                    <option value="4 horas (88 dBA)">{t('db4h')}</option>
                    <option value="2 horas (91 dBA)">{t('db2h')}</option>
                    <option value="1 hora o menos (94+ dBA)">{t('db1h')}</option>
                  </select>
                  <div className="flex items-center gap-2">
                    <input type="number" placeholder={t('decibelesPlaceholder')} className="flex-1 p-2 border rounded text-sm" value={formData.ruido.decibeles} onChange={e => updateField('ruido', 'decibeles', e.target.value)} />
                    <span className="text-sm text-gray-500 font-bold">dB(A)</span>
                  </div>
                </div>
              )}
            </div>

            <div className="bg-white p-4 rounded-lg shadow border-l-4 border-gray-400">
              <div className="flex justify-between items-center">
                <h4 className="font-bold text-gray-800 flex items-center gap-2"><Wind size={18}/> {t('polvoTitle')}</h4>
                <label className="flex items-center gap-2 text-sm cursor-pointer font-bold text-gray-600">
                  <input type="checkbox" className="w-5 h-5" checked={formData.polvo.presente} onChange={e => updateField('polvo', 'presente', e.target.checked)} /> {t('expuesto')}
                </label>
              </div>
              {formData.polvo.presente && (
                <div className="grid grid-cols-1 gap-2 mt-3 pt-3 border-t">
                  <input type="text" placeholder={t('polvoFuente')} className="w-full p-2 border rounded text-sm" value={formData.polvo.fuente} onChange={e => updateField('polvo', 'fuente', e.target.value)} />
                  <select className="w-full p-2 border rounded text-sm" value={formData.polvo.tipo} onChange={e => updateField('polvo', 'tipo', e.target.value)}>
                    <option value="">{t('polvoTipo')}</option>
                    <option value="Fracción Inhalable">{t('polvoInhalable')}</option>
                    <option value="Fracción Respirable">{t('polvoRespirable')}</option>
                    <option value="Humos Metálicos">{t('humosMetalicos')}</option>
                    <option value="Neblinas">{t('neblinas')}</option>
                  </select>
                  <select className="w-full p-2 border rounded text-sm" value={formData.polvo.nivel} onChange={e => updateField('polvo', 'nivel', e.target.value)}>
                    <option value="">{t('nivelVisual')}</option>
                    <option value="Bajo">{t('polvoBajo')}</option>
                    <option value="Moderado">{t('polvoModerado')}</option>
                    <option value="Alto">{t('polvoAlto')}</option>
                  </select>
                </div>
              )}
            </div>

            <div className="bg-white p-4 rounded-lg shadow border-l-4 border-orange-400">
              <div className="flex justify-between items-center">
                <h4 className="font-bold text-gray-800 flex items-center gap-2"><Thermometer size={18} className="text-orange-500"/> {t('calorTitle')}</h4>
                <label className="flex items-center gap-2 text-sm cursor-pointer font-bold text-gray-600">
                  <input type="checkbox" className="w-5 h-5 accent-orange-500" checked={formData.calor.presente} onChange={e => updateField('calor', 'presente', e.target.checked)} /> {t('expuesto')}
                </label>
              </div>
              {formData.calor.presente && (
                <div className="grid grid-cols-1 gap-2 mt-3 pt-3 border-t">
                  <input type="text" placeholder={t('calorFuente')} className="w-full p-2 border rounded text-sm" value={formData.calor.fuente} onChange={e => updateField('calor', 'fuente', e.target.value)} />
                  <select className="border p-2 rounded text-sm w-full" value={formData.calor.riesgo} onChange={e => updateField('calor', 'riesgo', e.target.value)}>
                    <option value="">{t('calorRiesgo')}</option>
                    <option value="Incomodidad Térmica">{t('incomodidad')}</option>
                    <option value="Riesgo de Estrés Térmico">{t('estresTermico')}</option>
                    <option value="Riesgo de Golpe de Calor">{t('golpeCalor')}</option>
                  </select>
                </div>
              )}
            </div>

            {/* OTROS - Compactos */}
            <div className="bg-white p-4 rounded-lg shadow">
              <h4 className="font-bold text-gray-800 mb-2 border-b pb-1">{t('otrosFactores')}</h4>
              <div className="space-y-3 text-sm mt-3">
                <div className="flex flex-col gap-1">
                  <span className="font-bold text-gray-600 flex items-center gap-1"><Sun size={14}/> {t('iluminacion')}</span>
                  <div className="flex gap-2">
                    <select className="border p-2 rounded flex-1" value={formData.iluminacion.tipo} onChange={e => updateField('iluminacion', 'tipo', e.target.value)}><option value="">{t('tipo')}</option><option value="Natural">{t('natural')}</option><option value="Artificial">{t('artificial')}</option></select>
                    <select className="border p-2 rounded flex-1" value={formData.iluminacion.nivel} onChange={e => updateField('iluminacion', 'nivel', e.target.value)}><option value="">{t('nivel')}</option><option value="Baja">{t('baja')}</option><option value="Adecuada">{t('adecuada')}</option><option value="Muy Alta">{t('deslumbramiento')}</option></select>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-bold text-gray-600 flex items-center gap-1"><Wind size={14}/> {t('ventilacion')}</span>
                  <div className="flex gap-2">
                    <select className="border p-2 rounded flex-1" value={formData.ventilacion.tipo} onChange={e => updateField('ventilacion', 'tipo', e.target.value)}><option value="">{t('tipo')}</option><option value="Natural">{t('natural')}</option><option value="Artificial">{t('artificial')}</option></select>
                    <select className="border p-2 rounded flex-1" value={formData.ventilacion.calidad} onChange={e => updateField('ventilacion', 'calidad', e.target.value)}><option value="">{t('calidad')}</option><option value="Buena">{t('buena')}</option><option value="Deficiente">{t('deficiente')}</option></select>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                   <span className="font-bold text-gray-600 flex items-center gap-1"><Zap size={14}/> {t('radiacion')}</span>
                   <select className="border p-2 rounded w-full" value={formData.radiaciones.tipo} onChange={e => updateField('radiaciones', 'tipo', e.target.value)}>
                     <option value="Ninguna">{t('ninguna')}</option>
                     <option value="Ionizante">{t('ionizante')}</option>
                     <option value="No Ionizante">{t('noIonizante')}</option>
                   </select>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB: ERGONOMIA */}
        {activeTab === 'ergonomia' && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200 shadow-sm">
              <h3 className="text-blue-800 font-bold mb-1 flex items-center gap-2"><Activity size={20}/> {t('ergoTitle')}</h3>
              <p className="text-xs text-blue-600 mb-4 bg-blue-100 p-2 rounded">{t('ergoDesc')}</p>
              
              <div className="space-y-4">
                
                {/* POSTURAS */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                  <label className="flex items-center justify-between p-3 cursor-pointer hover:bg-gray-50 transition-colors">
                    <div>
                      <span className="font-bold block text-gray-800">{t('ergoPosturas')}</span>
                      <span className="text-xs text-gray-500 block mt-1">{t('ergoPosturasDesc')}</span>
                    </div>
                    <input type="checkbox" className="w-5 h-5 accent-blue-600 rounded" checked={formData.ergoPosturas.presente} onChange={e => updateField(null, 'ergoPosturas', {...formData.ergoPosturas, presente: e.target.checked})} />
                  </label>
                  {formData.ergoPosturas.presente && (
                    <div className="p-3 bg-blue-50/50 border-t border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                      {[
                        { value: 'Manos > cabeza', key: 'posturaManosCabeza' },
                        { value: 'Codos > hombro', key: 'posturaCodosHombro' },
                        { value: 'Espalda inclinada > 30°', key: 'posturaEspaldaInclinada' },
                        { value: 'Espalda extendida > 30°', key: 'posturaEspaldaExtendida' },
                        { value: 'Cuello doblado/girado > 30°', key: 'posturaCuello' },
                        { value: 'Sentado con espalda girada > 30°', key: 'posturaSentado' },
                        { value: 'De cuclillas o rodillas', key: 'posturaCuclillas' }
                      ].map(opt => (
                        <label key={opt.value} className="flex items-center gap-2 text-gray-700">
                          <input type="checkbox" className="accent-blue-600" checked={formData.ergoPosturas.detalles.includes(opt.value)} onChange={() => toggleErgoDetail('ergoPosturas', opt.value)} /> {t(opt.key)}
                        </label>
                      ))}
                    </div>
                  )}
                </div>

                {/* CARGAS */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                  <label className="flex items-center justify-between p-3 cursor-pointer hover:bg-gray-50 transition-colors">
                    <div>
                      <span className="font-bold block text-gray-800">{t('ergoCargas')}</span>
                      <span className="text-xs text-gray-500 block mt-1">{t('ergoCargasDesc')}</span>
                    </div>
                    <input type="checkbox" className="w-5 h-5 accent-blue-600 rounded" checked={formData.ergoCargas.presente} onChange={e => updateField(null, 'ergoCargas', {...formData.ergoCargas, presente: e.target.checked})} />
                  </label>
                  {formData.ergoCargas.presente && (
                    <div className="p-3 bg-blue-50/50 border-t border-gray-100">
                      <select className="w-full p-2 border rounded text-sm bg-white" value={formData.ergoCargas.tipo} onChange={e => updateField(null, 'ergoCargas', {...formData.ergoCargas, tipo: e.target.value})}>
                        <option value="">{t('ergoCargasSelect')}</option>
                        <option value="40 Kg (1 vez/día)">{t('cargas40')}</option>
                        <option value="25 Kg (> 12 veces/hora)">{t('cargas25')}</option>
                        <option value="5 Kg (> 2 veces/minuto)">{t('cargas5')}</option>
                        <option value="< 3 Kg (> 4 veces/minuto)">{t('cargas3')}</option>
                      </select>
                    </div>
                  )}
                </div>

                {/* MANOS */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                  <label className="flex items-center justify-between p-3 cursor-pointer hover:bg-gray-50 transition-colors">
                    <div>
                      <span className="font-bold block text-gray-800">{t('ergoManos')}</span>
                      <span className="text-xs text-gray-500 block mt-1">{t('ergoManosDesc')}</span>
                    </div>
                    <input type="checkbox" className="w-5 h-5 accent-blue-600 rounded" checked={formData.ergoManos.presente} onChange={e => updateField(null, 'ergoManos', {...formData.ergoManos, presente: e.target.checked})} />
                  </label>
                  {formData.ergoManos.presente && (
                    <div className="p-3 bg-blue-50/50 border-t border-gray-100 grid grid-cols-1 gap-2 text-sm">
                      {[
                        { value: 'Pinza de objeto > 1 Kg', key: 'manosPinza' },
                        { value: 'Fuerza con muñeca flexionada/extendida', key: 'manosFlexionada' },
                        { value: 'Fuerza con muñeca lateralizada/girada', key: 'manosLateral' },
                        { value: 'Atornillado de forma intensa', key: 'manosAtornillado' }
                      ].map(opt => (
                        <label key={opt.value} className="flex items-center gap-2 text-gray-700">
                          <input type="checkbox" className="accent-blue-600" checked={formData.ergoManos.detalles.includes(opt.value)} onChange={() => toggleErgoDetail('ergoManos', opt.value)} /> {t(opt.key)}
                        </label>
                      ))}
                    </div>
                  )}
                </div>

                {/* REPETITIVO */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                  <label className="flex items-center justify-between p-3 cursor-pointer hover:bg-gray-50 transition-colors">
                    <div>
                      <span className="font-bold block text-gray-800">{t('ergoRepetitivo')}</span>
                      <span className="text-xs text-gray-500 block mt-1">{t('ergoRepetitivoDesc')}</span>
                    </div>
                    <input type="checkbox" className="w-5 h-5 accent-blue-600 rounded" checked={formData.ergoRepetitivo.presente} onChange={e => updateField(null, 'ergoRepetitivo', {...formData.ergoRepetitivo, presente: e.target.checked})} />
                  </label>
                  {formData.ergoRepetitivo.presente && (
                    <div className="p-3 bg-blue-50/50 border-t border-gray-100">
                      <span className="text-xs font-bold text-gray-600 mb-2 block">{t('gruposMusculares')}</span>
                      <div className="flex flex-wrap gap-4 text-sm">
                        {[
                          { value: 'Cuello', key: 'cuello' },
                          { value: 'Hombros', key: 'hombros' },
                          { value: 'Codos', key: 'codos' },
                          { value: 'Muñecas/Manos', key: 'munecasManos' }
                        ].map(opt => (
                          <label key={opt.value} className="flex items-center gap-2 text-gray-700">
                            <input type="checkbox" className="accent-blue-600" checked={formData.ergoRepetitivo.detalles.includes(opt.value)} onChange={() => toggleErgoDetail('ergoRepetitivo', opt.value)} /> {t(opt.key)}
                          </label>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* IMPACTO Y VIBRACION */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                      <div className="p-3 hover:bg-gray-50 transition-colors">
                        <label className="flex items-center justify-between cursor-pointer mb-2">
                          <div>
                            <span className="font-bold block text-gray-800 text-sm">{t('ergoImpacto')}</span>
                            <span className="text-xs text-gray-500">{t('ergoImpactoDesc')}</span>
                          </div>
                          <input type="checkbox" className="w-5 h-5 accent-blue-600 rounded" checked={formData.ergoImpacto.presente} onChange={e => updateField(null, 'ergoImpacto', {...formData.ergoImpacto, presente: e.target.checked})} />
                        </label>
                        {formData.ergoImpacto.presente && (
                          <div className="mt-2 border-t pt-2 flex gap-4 text-sm">
                            {[
                              { value: 'Manos', key: 'manos' },
                              { value: 'Rodillas', key: 'rodillas' }
                            ].map(opt => (
                               <label key={opt.value} className="flex items-center gap-2 text-gray-700">
                                 <input type="checkbox" className="accent-blue-600" checked={formData.ergoImpacto.detalles.includes(opt.value)} onChange={() => toggleErgoDetail('ergoImpacto', opt.value)} /> {t(opt.key)}
                               </label>
                            ))}
                          </div>
                        )}
                      </div>
                   </div>

                   <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                      <div className="p-3 hover:bg-gray-50 transition-colors">
                        <label className="flex items-center justify-between cursor-pointer mb-2">
                          <div>
                            <span className="font-bold block text-gray-800 text-sm">{t('ergoVibracion')}</span>
                            <span className="text-xs text-gray-500">{t('ergoVibracionDesc')}</span>
                          </div>
                          <input type="checkbox" className="w-5 h-5 accent-blue-600 rounded" checked={formData.ergoVibracion.presente} onChange={e => updateField(null, 'ergoVibracion', {...formData.ergoVibracion, presente: e.target.checked})} />
                        </label>
                        {formData.ergoVibracion.presente && (
                          <select className="w-full mt-2 p-1 border rounded text-sm bg-white" value={formData.ergoVibracion.nivel} onChange={e => updateField(null, 'ergoVibracion', {...formData.ergoVibracion, nivel: e.target.value})}>
                            <option value="">{t('nivel')}</option>
                            <option value="Moderado (>30 min/día)">{t('moderado')}</option>
                            <option value="Alto">{t('altoVib')}</option>
                          </select>
                        )}
                      </div>
                   </div>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* TAB: CONTROLES */}
        {activeTab === 'controles' && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <div className="bg-white p-4 rounded-lg shadow">
              <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2"><ShieldAlert className="text-blue-600"/> {t('controlesTitle')}</h3>
              <p className="text-xs text-gray-500 mb-4">{t('controlesDesc')}</p>

              <div className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-gray-700 uppercase">{t('eliminacion')}</label>
                  <textarea rows="2" placeholder={t('eliminacionPlaceholder')} className="w-full p-2 mt-1 border rounded bg-green-50 focus:bg-white" value={formData.ctrlEliminacion} onChange={e => updateField(null, 'ctrlEliminacion', e.target.value)} />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-700 uppercase">{t('ingenieria')}</label>
                  <textarea rows="2" placeholder={t('ingenieriaPlaceholder')} className="w-full p-2 mt-1 border rounded bg-blue-50 focus:bg-white" value={formData.ctrlIngenieria} onChange={e => updateField(null, 'ctrlIngenieria', e.target.value)} />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-700 uppercase">{t('administrativo')}</label>
                  <textarea rows="2" placeholder={t('administrativoPlaceholder')} className="w-full p-2 mt-1 border rounded bg-yellow-50 focus:bg-white" value={formData.ctrlAdministrativo} onChange={e => updateField(null, 'ctrlAdministrativo', e.target.value)} />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-700 uppercase">{t('epp')}</label>
                  <textarea rows="2" placeholder={t('eppPlaceholder')} className="w-full p-2 mt-1 border rounded bg-red-50 focus:bg-white" value={formData.ctrlEpp} onChange={e => updateField(null, 'ctrlEpp', e.target.value)} />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB: EVIDENCIAS */}
        {activeTab === 'evidencias' && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <div className="bg-white p-4 rounded-lg shadow">
              <h3 className="font-bold text-gray-800 mb-2 flex items-center gap-2"><Camera className="text-blue-600"/> {t('evidenciasTitle')}</h3>
              <p className="text-xs text-gray-500 mb-4">{t('evidenciasDesc')}</p>

              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center bg-gray-50 hover:bg-gray-100 transition-colors">
                <input type="file" id="foto-upload" accept="image/*" multiple className="hidden" onChange={handlePhotoUpload} />
                <label htmlFor="foto-upload" className="cursor-pointer flex flex-col items-center">
                  <Camera size={32} className="text-gray-400 mb-2" />
                  <span className="text-sm font-bold text-blue-600">{t('tocarFoto')}</span>
                  <span className="text-xs text-gray-500 mt-1">{t('seleccionarVarias')}</span>
                </label>
              </div>

              {formData.fotos.length > 0 && (
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {formData.fotos.map((foto, idx) => (
                    <div key={idx} className="relative group rounded-lg overflow-hidden border">
                      <img src={foto.url} alt={`Evidencia ${idx}`} className="w-full h-32 object-cover" />
                      <button onClick={() => removePhoto(idx)} className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-1 text-xs opacity-80 hover:opacity-100">X</button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB: CIERRE */}
        {activeTab === 'cierre' && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <div className="bg-white p-4 rounded-lg shadow">
              <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2"><CheckSquare className="text-blue-600"/> {t('cierreTitle')}</h3>

              <div className="space-y-4">
                <div>
                  <label className="text-sm font-bold text-gray-700">{t('conclusiones')}</label>
                  <textarea rows="4" placeholder={t('conclusionesPlaceholder')} className="w-full p-3 mt-1 border rounded focus:ring-2 focus:ring-blue-500 outline-none" value={formData.conclusiones} onChange={e => updateField(null, 'conclusiones', e.target.value)} />
                </div>
                <div>
                  <label className="text-sm font-bold text-gray-700">{t('recomendaciones')}</label>
                  <textarea rows="4" placeholder={t('recomendacionesPlaceholder')} className="w-full p-3 mt-1 border rounded focus:ring-2 focus:ring-blue-500 outline-none" value={formData.recomendaciones} onChange={e => updateField(null, 'recomendaciones', e.target.value)} />
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
      
      {/* Navegación Inferior Flotante (Botones) */}
      {activeTab !== 'reporte' && (
        <div className="fixed bottom-0 left-0 w-full bg-white p-3 border-t shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] flex justify-between items-center z-20">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{activeTab}</span>
          {activeTab !== 'cierre' ? (
            <button 
              onClick={() => {
                const tabs = ['general', 'tareas', 'fisico', 'ergonomia', 'controles', 'evidencias', 'cierre', 'reporte'];
                setActiveTab(tabs[tabs.indexOf(activeTab) + 1]);
                window.scrollTo(0, 0);
              }}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 active:scale-95 transition-all shadow-md"
            >
              {t('siguiente')}
            </button>
          ) : (
            <button onClick={() => {setActiveTab('reporte'); window.scrollTo(0,0);}} className="bg-green-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-green-700 flex items-center gap-2 shadow-md">
              <FileText size={18}/> {t('verReporte')}
            </button>
          )}
        </div>
      )}

      {/* --- VISTA DE REPORTE --- */}
      {activeTab === 'reporte' && (
        <div className="bg-white min-h-screen p-8 max-w-5xl mx-auto border shadow-lg print:shadow-none print:border-none print:p-0 text-sm">
          <div className="flex justify-between items-end mb-6 border-b-2 border-black pb-4">
            <div>
              <h1 className="text-2xl font-black uppercase text-gray-800">{t('reporteTitle')}</h1>
              <p className="text-gray-600 font-medium tracking-wide">{t('reporteSubtitle')}</p>
            </div>
            <div className="text-right">
              <div className="font-bold text-lg">{t('fecha')}: {formData.fecha}</div>
            </div>
          </div>

          <div className="mb-6">
            <h2 className="bg-gray-800 text-white font-bold p-1 px-2 uppercase mb-2 text-xs tracking-wider">{t('seccion1')}</h2>
            <table className="w-full border-collapse border border-gray-400 text-xs">
              <tbody>
                <tr>
                  <td className="border border-gray-400 p-2 font-bold bg-gray-100 w-1/6">{t('macroproceso')}</td>
                  <td className="border border-gray-400 p-2 w-1/3">{formData.macroproceso}</td>
                  <td className="border border-gray-400 p-2 font-bold bg-gray-100 w-1/6">{t('subproceso')}</td>
                  <td className="border border-gray-400 p-2 w-1/3">{formData.subproceso}</td>
                </tr>
                <tr>
                  <td className="border border-gray-400 p-2 font-bold bg-gray-100">{t('puesto')}</td>
                  <td className="border border-gray-400 p-2" colSpan="3">{formData.puestoTrabajo}</td>
                </tr>
                <tr>
                  <td className="border border-gray-400 p-2 font-bold bg-gray-100">{t('personal')}</td>
                  <td className="border border-gray-400 p-2" colSpan="3">
                    <span className="mr-4"><b>{t('varones')}:</b> {formData.numVarones}</span>
                    <span className="mr-4"><b>{t('mujeres')}:</b> {formData.numMujeres}</span>
                    <span className="mr-4"><b>{t('sensibles')}:</b> {formData.sensibles?t('si'):t('no')}</span>
                    <span className="mr-4"><b>{t('discapacitados')}:</b> {formData.discapacitados?t('si'):t('no')}</span>
                    <span><b>{t('gestantes')}:</b> {formData.gestantes?t('si'):t('no')}</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* MÓDULO REPORTE: POBLACIÓN VULNERABLE (Condicional) */}
          {(formData.gestantes || formData.discapacitados) && (
            <div className="mb-6 break-inside-avoid">
              <h2 className="bg-indigo-800 text-white font-bold p-1 px-2 uppercase mb-2 text-xs tracking-wider">{t('seccion11')}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                {formData.gestantes && (
                  <div className="border border-pink-300 p-3 bg-pink-50/30 text-xs">
                    <h3 className="font-bold text-pink-800 mb-2 border-b border-pink-200 pb-1">{t('gestLey')}</h3>
                    <ul className="space-y-1 text-gray-800">
                      <li className="flex gap-2"><b>{t('quimicosTera')}</b> {formData.evalGestante.quimicos ? <span className="text-red-600 font-bold">{t('expuesta')}</span> : t('no')}</li>
                      <li className="flex gap-2"><b>{t('radIonTerm')}</b> {formData.evalGestante.radiaciones ? <span className="text-red-600 font-bold">{t('expuesta')}</span> : t('no')}</li>
                      <li className="flex gap-2"><b>{t('riesgoBio')}</b> {formData.evalGestante.biologicos ? <span className="text-red-600 font-bold">{t('expuesta')}</span> : t('no')}</li>
                      <li className="flex gap-2"><b>{t('sobreesfuerzo')}</b> {formData.evalGestante.esfuerzoCarga ? <span className="text-red-600 font-bold">{t('expuesta')}</span> : t('no')}</li>
                      <li className="flex gap-2"><b>{t('bipedestacionLabel')}</b> {formData.evalGestante.bipedestacion ? <span className="text-red-600 font-bold">{t('siMas4h')}</span> : t('no')}</li>
                      <li className="flex gap-2"><b>{t('vibCEntero')}</b> {formData.evalGestante.vibraciones ? <span className="text-red-600 font-bold">{t('expuesta')}</span> : t('no')}</li>
                      <li className="flex gap-2"><b>{t('trabajoNoct')}</b> {formData.evalGestante.nocturno ? <span className="text-red-600 font-bold">{t('si')}</span> : t('no')}</li>
                    </ul>
                    {formData.evalGestante.detalles && <p className="mt-2 text-gray-600"><b>{t('detalles')}</b> {formData.evalGestante.detalles}</p>}
                  </div>
                )}

                {formData.discapacitados && (
                  <div className="border border-teal-300 p-3 bg-teal-50/30 text-xs">
                    <h3 className="font-bold text-teal-800 mb-2 border-b border-teal-200 pb-1">{t('discapLey')}</h3>
                    <ul className="space-y-1 text-gray-800">
                      <li className="flex gap-2"><b>{t('tipoDiscap')}</b> {formData.evalDiscapacidad.tipo || t('noEspecificado')}</li>
                      <li className="flex gap-2"><b>{t('barrerasAccesoLabel')}</b> {formData.evalDiscapacidad.barrerasAcceso ? <span className="text-red-600 font-bold">{t('siExisten')}</span> : t('no')}</li>
                      <li className="flex gap-2"><b>{t('faltaAjustes')}</b> {formData.evalDiscapacidad.mobiliarioInadecuado ? <span className="text-red-600 font-bold">{t('si')}</span> : t('no')}</li>
                      <li className="flex gap-2"><b>{t('planEvacNoAdapt')}</b> {formData.evalDiscapacidad.sinEvacuacionAdaptada ? <span className="text-red-600 font-bold">{t('siRiesgo')}</span> : t('no')}</li>
                    </ul>
                    {formData.evalDiscapacidad.detalles && <p className="mt-2 text-gray-600"><b>{t('ajustesRequeridos')}</b> {formData.evalDiscapacidad.detalles}</p>}
                  </div>
                )}

              </div>
            </div>
          )}

          <div className="mb-6">
            <h2 className="bg-gray-800 text-white font-bold p-1 px-2 uppercase mb-2 text-xs tracking-wider">{t('seccion2')}</h2>
            <table className="w-full border-collapse border border-gray-400 mb-2 text-xs">
              <tbody>
                <tr><td className="border border-gray-400 p-2 font-bold bg-gray-100 w-1/4">{t('tareasPrinciplab')}</td><td className="border border-gray-400 p-2">{formData.tareasPrincipales}</td></tr>
                <tr><td className="border border-gray-400 p-2 font-bold bg-gray-100">{t('tareasSecundlab')}</td><td className="border border-gray-400 p-2">{formData.tareasSecundarias}</td></tr>
                <tr><td className="border border-gray-400 p-2 font-bold bg-gray-100">{t('noRutinariasLab')}</td><td className="border border-gray-400 p-2">{formData.tareasNoRutinarias}</td></tr>
              </tbody>
            </table>
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="border border-gray-400 p-2"><span className="font-bold block mb-1">{t('dimensionesPuesto')}</span> {t('largo')}: {formData.dimLargo}m x {t('ancho')}: {formData.dimAncho}m x {t('alto')}: {formData.dimAlto}m</div>
              <div className="border border-gray-400 p-2"><span className="font-bold block mb-1">{t('recursos')}</span> {t('herrLabel')} {formData.herramientas} <br/> {t('equiposReporte')} {formData.equipos}</div>
            </div>
          </div>

          <div className="mb-6 break-inside-avoid">
            <h2 className="bg-gray-800 text-white font-bold p-1 px-2 uppercase mb-2 text-xs tracking-wider">{t('seccion3')}</h2>
            <table className="w-full border-collapse border border-gray-400 text-xs">
              <thead><tr className="bg-gray-100"><th className="border border-gray-400 p-1 w-1/4">{t('agente')}</th><th className="border border-gray-400 p-1">{t('detalleHallazgo')}</th></tr></thead>
              <tbody>
                <tr>
                  <td className="border border-gray-400 p-2 font-bold text-center">{t('ruido')}</td>
                  <td className="border border-gray-400 p-2">
                    {formData.ruido.presente ? (
                      <><b>{t('expuestoSi')}</b> {t('si')} | <b>{t('tipoLab')}</b> {formData.ruido.tipo} | <b>{t('convLab')}</b> {formData.ruido.conversacion} <br/> <b>{t('limiteExp')}</b> {formData.ruido.exposicion} | <b>{t('dbMedido')}</b> {formData.ruido.decibeles || 'N/A'}</>
                    ) : t('noExpuesto')}
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-400 p-2 font-bold text-center">{t('polvoParticulas')}</td>
                  <td className="border border-gray-400 p-2">
                    {formData.polvo.presente ? (
                      <><b>{t('expuestoSi')}</b> {t('si')} | <b>{t('fuente')}</b> {formData.polvo.fuente} | <b>{t('tipoLab')}</b> {formData.polvo.tipo} | <b>{t('nivelVisLab')}</b> {formData.polvo.nivel}</>
                    ) : t('noExpuesto')}
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-400 p-2 font-bold text-center">{t('calorEstres')}</td>
                  <td className="border border-gray-400 p-2">
                    {formData.calor.presente ? (
                      <><b>{t('expuestoSi')}</b> {t('si')} | <b>{t('fuente')}</b> {formData.calor.fuente} | <b>{t('riesgoLab')}</b> {formData.calor.riesgo}</>
                    ) : t('noExpuesto')}
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-400 p-2 font-bold text-center">{t('iluminacionOtros')}</td>
                  <td className="border border-gray-400 p-2">
                    <b>{t('luz')}</b> {formData.iluminacion.tipo} ({formData.iluminacion.nivel}) |
                    <b> {t('ventReporte')}</b> {formData.ventilacion.tipo} ({formData.ventilacion.calidad}) |
                    <b> {t('radReporte')}</b> {formData.radiaciones.tipo}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mb-6 break-inside-avoid">
            <h2 className="bg-gray-800 text-white font-bold p-1 px-2 uppercase mb-2 text-xs tracking-wider">{t('seccion4')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border border-gray-400 p-3 text-xs bg-gray-50">

              <div className={`flex flex-col gap-1 ${formData.ergoPosturas.presente ? 'text-red-700' : 'text-gray-500'}`}>
                <div className="font-bold flex items-center gap-1">
                  {formData.ergoPosturas.presente ? '[X]' : '[_]'} {t('posturasForzadas')}
                </div>
                {formData.ergoPosturas.presente && formData.ergoPosturas.detalles.length > 0 && (
                  <ul className="list-disc pl-5 text-gray-700">
                    {formData.ergoPosturas.detalles.map(d => <li key={d}>{d}</li>)}
                  </ul>
                )}
              </div>

              <div className={`flex flex-col gap-1 ${formData.ergoCargas.presente ? 'text-red-700' : 'text-gray-500'}`}>
                <div className="font-bold flex items-center gap-1">
                  {formData.ergoCargas.presente ? '[X]' : '[_]'} {t('levantCargas')}
                </div>
                {formData.ergoCargas.presente && formData.ergoCargas.tipo && (
                  <div className="pl-5 text-gray-700">• {formData.ergoCargas.tipo}</div>
                )}
              </div>

              <div className={`flex flex-col gap-1 ${formData.ergoManos.presente ? 'text-red-700' : 'text-gray-500'}`}>
                <div className="font-bold flex items-center gap-1">
                  {formData.ergoManos.presente ? '[X]' : '[_]'} {t('esfuerzoMM')}
                </div>
                {formData.ergoManos.presente && formData.ergoManos.detalles.length > 0 && (
                  <ul className="list-disc pl-5 text-gray-700">
                    {formData.ergoManos.detalles.map(d => <li key={d}>{d}</li>)}
                  </ul>
                )}
              </div>

              <div className={`flex flex-col gap-1 ${formData.ergoRepetitivo.presente ? 'text-red-700' : 'text-gray-500'}`}>
                <div className="font-bold flex items-center gap-1">
                  {formData.ergoRepetitivo.presente ? '[X]' : '[_]'} {t('movRepetitivos')}
                </div>
                {formData.ergoRepetitivo.presente && formData.ergoRepetitivo.detalles.length > 0 && (
                  <div className="pl-5 text-gray-700">{t('afecta')} {formData.ergoRepetitivo.detalles.join(', ')}</div>
                )}
              </div>

              <div className="flex flex-col gap-2">
                 <div className={`flex flex-col gap-1 ${formData.ergoImpacto.presente ? 'text-red-700' : 'text-gray-500'}`}>
                   <div className="font-bold flex items-center gap-1">
                     {formData.ergoImpacto.presente ? '[X]' : '[_]'} {t('impactoRep')}
                   </div>
                   {formData.ergoImpacto.presente && formData.ergoImpacto.detalles.length > 0 && (
                      <div className="pl-5 text-gray-700">{t('comoMartillo')} {formData.ergoImpacto.detalles.join(' / ')}</div>
                   )}
                 </div>

                 <div className={`flex flex-col gap-1 ${formData.ergoVibracion.presente ? 'text-red-700' : 'text-gray-500'}`}>
                   <div className="font-bold flex items-center gap-1">
                     {formData.ergoVibracion.presente ? '[X]' : '[_]'} {t('vibBrazoMano')}
                   </div>
                   {formData.ergoVibracion.presente && formData.ergoVibracion.nivel && (
                      <div className="pl-5 text-gray-700">{t('nivelLab')} {formData.ergoVibracion.nivel}</div>
                   )}
                 </div>
              </div>

            </div>
          </div>

          <div className="mb-6 break-inside-avoid">
            <h2 className="bg-gray-800 text-white font-bold p-1 px-2 uppercase mb-2 text-xs tracking-wider">{t('seccion5')}</h2>
            <table className="w-full border-collapse border border-gray-400 text-xs">
              <tbody>
                <tr><td className="border border-gray-400 p-2 font-bold bg-gray-100 w-1/4">{t('elimSust')}</td><td className="border border-gray-400 p-2">{formData.ctrlEliminacion || 'N/A'}</td></tr>
                <tr><td className="border border-gray-400 p-2 font-bold bg-gray-100">{t('cIngenieria')}</td><td className="border border-gray-400 p-2">{formData.ctrlIngenieria || 'N/A'}</td></tr>
                <tr><td className="border border-gray-400 p-2 font-bold bg-gray-100">{t('cAdmin')}</td><td className="border border-gray-400 p-2">{formData.ctrlAdministrativo || 'N/A'}</td></tr>
                <tr><td className="border border-gray-400 p-2 font-bold bg-gray-100">{t('eppLab')}</td><td className="border border-gray-400 p-2">{formData.ctrlEpp || 'N/A'}</td></tr>
              </tbody>
            </table>
          </div>

          <div className="mb-6 break-inside-avoid">
            <h2 className="bg-gray-800 text-white font-bold p-1 px-2 uppercase mb-2 text-xs tracking-wider">{t('seccion6')}</h2>
            <div className="border border-gray-400 p-3 text-xs mb-2 min-h-[60px]">
              <span className="font-bold block mb-1">{t('conclusiones')}:</span>
              <div className="whitespace-pre-wrap">{formData.conclusiones}</div>
            </div>
            <div className="border border-gray-400 p-3 text-xs min-h-[60px]">
              <span className="font-bold block mb-1">{t('recomendaciones')}:</span>
              <div className="whitespace-pre-wrap">{formData.recomendaciones}</div>
            </div>
          </div>

          {formData.fotos.length > 0 && (
            <div className="mb-6 break-inside-avoid">
              <h2 className="bg-gray-800 text-white font-bold p-1 px-2 uppercase mb-2 text-xs tracking-wider">{t('seccion7')}</h2>
              <div className="grid grid-cols-3 gap-2 border border-gray-400 p-2">
                {formData.fotos.map((foto, idx) => (
                  <div key={idx} className="border p-1"><img src={foto.url} alt="Evidencia" className="w-full h-32 object-cover" /></div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-16 pt-8 flex justify-around px-10 break-inside-avoid">
            <div className="border-t border-black w-64 text-center pt-2 font-bold text-xs uppercase">{t('firmaEvaluador')}<br/><span className="font-normal capitalize">{formData.evaluador}</span></div>
            <div className="border-t border-black w-64 text-center pt-2 font-bold text-xs uppercase">{t('revisadoPor')}</div>
          </div>
          
          <div className="fixed bottom-6 right-6 print:hidden flex flex-col gap-3">
            <button onClick={() => window.print()} className="bg-blue-600 text-white p-4 rounded-full shadow-2xl hover:bg-blue-700 flex items-center justify-center transition-transform hover:scale-105">
              <Printer size={28} />
            </button>
            <button onClick={() => setActiveTab('general')} className="bg-gray-800 text-white p-4 rounded-full shadow-2xl hover:bg-black flex items-center justify-center transition-transform hover:scale-105">
              <Layout size={28} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;

