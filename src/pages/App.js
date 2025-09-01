import { useState } from 'react';
import gitLogo from '../assets/logo.png'
import Input from '../components/Input';
import Button from '../components/Button';
import ItemRepo from '../components/ItemRepo';
import { api } from '../services/api';

import { Container } from './styles';

function App() {
  const [ currentRepo, setCurrentRepo] = useState('')
  const [respos, setRepos] = useState ([]);

  const handleSearchRepo = async () => {

    const {data} = await api.get(`repos/${currentRepo}`)
  
    if(data.id){

      const isExist = respos.find( repo => repo.id === data.id)
      
      if(!isExist){
        setRepos( prev => [...prev, data]);
        setCurrentRepo('')
      return
      }
    }
    alert('Repositório não encontrado!')
  
  }

  const handleRemoveRepo = (id) => {
    setRepos(respos.filter((repo) => repo.id !== id));
  }

  return (
    <Container>

     <img src={gitLogo} width={72} height={72} alt="Logo Github" />

     <Input value={currentRepo} onChange={(e) => setCurrentRepo (e.target.value)} />
     
     <Button onClick= {handleSearchRepo} />

     {respos.map( repo => <ItemRepo handleRemoveRepo={handleRemoveRepo} repo={repo}/>)}

    </Container>
  );
}

export default App;
