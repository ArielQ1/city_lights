import { useNavigate } from 'react-router-dom'
import fondo from '../assets/fondo2.avif'
import logo from '../assets/logo.png'

export function Home () {
  const navigate = useNavigate()

  const handleLogin = () => {
    navigate('/login')
  }

  const handleRegister = () => {
    navigate('/register')
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-900 via-gray-800 to-slate-900'>
      <header className='bg-black/20 backdrop-blur-sm border-b border-gray-700'>
        <div className='container mx-auto px-6 py-4 flex justify-between items-center'>
          <div className='text-2xl font-bold text-white'>City Lights</div>
          <div className='flex gap-4'>
            <button
              className='bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg transition-all duration-300 transform hover:scale-105'
              onClick={handleLogin}
            >
              Ingresar
            </button>
            <button
              className='border border-purple-600 text-purple-400 hover:bg-purple-600 hover:text-white px-6 py-2 rounded-lg transition-all duration-300'
              onClick={handleRegister}
            >
              Registrarse
            </button>
          </div>
        </div>
      </header>

      <section className='relative h-screen flex items-center justify-center text-white'>
        <div className='absolute inset-0 bg-gradient-to-r from-black/80 to-transparent' />
        <div
          className='absolute inset-0 bg-cover bg-center bg-no-repeat'
          style={{ backgroundImage: `url(${fondo})` }}
        />

        <div className='relative z-10 text-center max-w-4xl px-6'>
          <h1 className='text-6xl font-bold mb-6 leading-tight'>
            Tu nuevo hogar te está esperando
          </h1>
          <p className='text-xl mb-8 opacity-90'>
            Descubre espacios únicos en el corazón de la ciudad. Apartamentos, oficinas y garajes con la máxima seguridad y comodidad.
          </p>
          <div className='flex flex-col sm:flex-row gap-4 justify-center'>
            <button className='bg-purple-600 hover:bg-purple-700 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105'>
              Explorar Propiedades
            </button>
            <button className='border border-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300'>
              Ver Tours Virtuales
            </button>
          </div>
        </div>
      </section>
      <section className='py-20 px-6'>
        <div className='container mx-auto'>
          <div className='text-center mb-16'>
            <h2 className='text-4xl font-bold text-white mb-4'>Nuestros Servicios</h2>
            <p className='text-gray-300 text-lg max-w-2xl mx-auto'>
              Ofrecemos una amplia gama de espacios diseñados para satisfacer todas tus necesidades
            </p>
          </div>
          <div className='grid md:grid-cols-3 gap-8'>
            <div className='bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-8 text-center hover:transform hover:scale-105 transition-all duration-300'>
              <div className='bg-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6'>
                <svg className='w-8 h-8 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z' />
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M8 21h8' />
                </svg>
              </div>
              <h3 className='text-2xl font-bold text-white mb-4'>Apartamentos</h3>
              <p className='text-gray-300 mb-6'>Espacios modernos y completamente amueblados con todas las comodidades</p>
              <ul className='text-gray-400 text-sm space-y-2'>
                <li>• Cocina equipada</li>
                <li>• Internet de alta velocidad</li>
                <li>• Área de lavandería</li>
                <li>• Balcón con vista panorámica</li>
              </ul>
            </div>

            <div className='bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-8 text-center hover:transform hover:scale-105 transition-all duration-300'>
              <div className='bg-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6'>
                <svg className='w-8 h-8 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' />
                </svg>
              </div>
              <h3 className='text-2xl font-bold text-white mb-4'>Oficinas</h3>
              <p className='text-gray-300 mb-6'>Espacios profesionales ideales para empresas y emprendedores</p>
              <ul className='text-gray-400 text-sm space-y-2'>
                <li>• Salas de reuniones</li>
                <li>• Recepción profesional</li>
                <li>• Servicios de limpieza</li>
                <li>• Acceso 24/7</li>
              </ul>
            </div>

            <div className='bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-8 text-center hover:transform hover:scale-105 transition-all duration-300'>
              <div className='bg-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6'>
                <svg className='w-8 h-8 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M10.5 4L12 2l1.5 2M21 3H3l2 8h14l2-8z' />
                </svg>
              </div>
              <h3 className='text-2xl font-bold text-white mb-4'>Garajes</h3>
              <p className='text-gray-300 mb-6'>Estacionamiento seguro y protegido para tu vehículo</p>
              <ul className='text-gray-400 text-sm space-y-2'>
                <li>• Acceso controlado</li>
                <li>• Vigilancia 24/7</li>
                <li>• Espacios amplios</li>
                <li>• Fácil acceso vehicular</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section className='py-20 px-6 bg-gray-900/50'>
        <div className='container mx-auto'>
          <div className='grid md:grid-cols-2 gap-12 items-center'>
            <div>
              <h2 className='text-4xl font-bold text-white mb-6'>Máxima Seguridad Garantizada</h2>
              <p className='text-gray-300 text-lg mb-8'>
                Tu tranquilidad es nuestra prioridad. Contamos con los más altos estándares de seguridad para proteger tu hogar y tus pertenencias.
              </p>

              <div className='space-y-6'>
                <div className='flex items-start gap-4'>
                  <div className='bg-green-600 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1'>
                    <svg className='w-4 h-4 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                      <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 13l4 4L19 7' />
                    </svg>
                  </div>
                  <div>
                    <h4 className='text-white font-semibold mb-1'>Sistema de Vigilancia 24/7</h4>
                    <p className='text-gray-400'>Cámaras de alta definición en todas las áreas comunes y accesos</p>
                  </div>
                </div>
                <div className='flex items-start gap-4'>
                  <div className='bg-green-600 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1'>
                    <svg className='w-4 h-4 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                      <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 13l4 4L19 7' />
                    </svg>
                  </div>
                  <div>
                    <h4 className='text-white font-semibold mb-1'>Control de Acceso Biométrico</h4>
                    <p className='text-gray-400'>Ingreso solo con tarjetas de proximidad y reconocimiento facial</p>
                  </div>
                </div>
                <div className='flex items-start gap-4'>
                  <div className='bg-green-600 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1'>
                    <svg className='w-4 h-4 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                      <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 13l4 4L19 7' />
                    </svg>
                  </div>
                  <div>
                    <h4 className='text-white font-semibold mb-1'>Personal de Seguridad Capacitado</h4>
                    <p className='text-gray-400'>Equipo profesional presente las 24 horas del día</p>
                  </div>
                </div>
                <div className='flex items-start gap-4'>
                  <div className='bg-green-600 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1'>
                    <svg className='w-4 h-4 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                      <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 13l4 4L19 7' />
                    </svg>
                  </div>
                  <div>
                    <h4 className='text-white font-semibold mb-1'>Sistema contra Incendios</h4>
                    <p className='text-gray-400'>Detectores de humo, sprinklers y salidas de emergencia señalizadas</p>
                  </div>
                </div>
              </div>
            </div>
            <div className='relative'>
              <img
                src={logo}
                alt='Edificio seguro'
                className='rounded-lg shadow-2xl'
              />
              <div className='absolute -bottom-6 -right-6 bg-purple-600 text-white p-6 rounded-lg'>
                <div className='text-3xl font-bold'>100%</div>
                <div className='text-sm'>Seguro</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className='py-20 px-6'>
        <div className='container mx-auto text-center'>
          <h2 className='text-4xl font-bold text-white mb-6'>¿Listo para mudarte?</h2>
          <p className='text-gray-300 text-lg mb-10 max-w-2xl mx-auto'>
            Contáctanos hoy mismo y descubre tu nuevo hogar en City Lights. Nuestro equipo está listo para ayudarte.
          </p>
          <div className='flex flex-col sm:flex-row gap-4 justify-center'>
            <button
              className='bg-purple-600 hover:bg-purple-700 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105'
              onClick={handleRegister}
            >
              Comenzar Ahora
            </button>
            <button className='border border-purple-600 text-purple-400 hover:bg-purple-600 hover:text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300'>
              Programar Visita
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className='bg-black/50 border-t border-gray-700 py-12 px-6'>
        <div className='container mx-auto'>
          <div className='grid md:grid-cols-4 gap-8'>
            <div>
              <h3 className='text-2xl font-bold text-white mb-4'>City Lights</h3>
              <p className='text-gray-400'>Tu hogar ideal en el corazón de la ciudad</p>
            </div>
            <div>
              <h4 className='text-white font-semibold mb-4'>Servicios</h4>
              <ul className='text-gray-400 space-y-2'>
                <li>Apartamentos</li>
                <li>Oficinas</li>
                <li>Garajes</li>
                <li>Mantenimiento</li>
              </ul>
            </div>
            <div>
              <h4 className='text-white font-semibold mb-4'>Contacto</h4>
              <ul className='text-gray-400 space-y-2'>
                <li>+1 (555) 123-4567</li>
                <li>info@citylights.com</li>
                <li>123 Main St, Ciudad</li>
              </ul>
            </div>
            <div>
              <h4 className='text-white font-semibold mb-4'>Síguenos</h4>
              <div className='flex gap-4'>
                <div className='w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-purple-600 transition-colors cursor-pointer'>
                  <span className='text-white text-sm'>f</span>
                </div>
                <div className='w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-purple-600 transition-colors cursor-pointer'>
                  <span className='text-white text-sm'>@</span>
                </div>
                <div className='w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-purple-600 transition-colors cursor-pointer'>
                  <span className='text-white text-sm'>in</span>
                </div>
              </div>
            </div>
          </div>
          <div className='border-t border-gray-700 mt-8 pt-8 text-center text-gray-400'>
            <p>&copy; 2025 City Lights. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
