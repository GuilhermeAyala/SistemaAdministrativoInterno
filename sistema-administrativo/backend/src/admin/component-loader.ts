import { fileURLToPath } from 'node:url';
import { ComponentLoader } from 'adminjs';
import Colaboradores from 'src/ComponentesAdm/listaColaboradores';

const componentLoader = new ComponentLoader();

const helloComponentPath = fileURLToPath(
  new URL('../ComponentesAdm/hello.js', import.meta.url),
  
);

const colaboradoresComponentPath = fileURLToPath(
  new URL('../ComponentesAdm/testeColaboradores.js', import.meta.url),
);

const Components = {
  MyFirstComponent: componentLoader.add(
    'ComponenteTeste',
    helloComponentPath,
  ),
  ColaboradoresComponent: componentLoader.add(
    'Colaboradores', 
    colaboradoresComponentPath,
  )
};

export { Components };
export default componentLoader;
