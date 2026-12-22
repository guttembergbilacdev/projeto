
import React, {useState,useCallback} from "react";
import {FaGithub, FaPlus, FaSpinner, FaBars, FaTrash} from "react-icons/fa";
import {Container, Form, SubmitButton, List, DeleteButton} from "./styles";
import api from "../../Services/Api";


export default function Main(){

    const [newRepo, setNewRepo] = useState('');

     const [repositorios, setrepositorios] = useState([]);

     const [loanding, setloanding] = useState(false)
   
      
  const handleSubmit = useCallback((e) => {
    e.preventDefault();

    async function submit(){
        setloanding(true);
        try{

            console.log('Aguardando a resposta...');

     const response = await api.get(`repos/${newRepo}`);

      const data = { name: response.data.full_name };

      console.log('Chegou:', data);

      setrepositorios([...repositorios, data]); 
       setNewRepo(''); 

        }catch(error){
            console.log(error);
        }finally{
             setloanding(false);
        }
      
    }

    submit(); 

  }, [newRepo, repositorios]); 

   function handleinputChange(e){
    setNewRepo(e.target.value);
  }

    return(
        <Container>
            <FaGithub size={48} />
            <h1>Meus repositorios
            </h1>

            <Form onSubmit={handleSubmit}>
                <input 
                type="text"
                 placeholder="Adicionar repositorios" 
                 value={newRepo}
                 onChange={handleinputChange}
                 />

                <SubmitButton loading={loanding ? 1 : 0}>
                    {
                    loanding ? (
                        <FaSpinner color="#fff" size={14}/>) : (
                
                    <FaPlus color="#fff" size={14} />
                    )}
                </SubmitButton>
                
            </Form>
        
               <List>
          {repositorios.map(repo => (
            <li key={repo.name}>
              <span>
                {/* botão de excluir (ainda sem ação) */}
                <DeleteButton onClick={() => {}}>
                  <FaTrash size={14} />
                </DeleteButton>
                {repo.name}
              </span>
              <a href="#">
                <FaBars size={20} />
              </a>
            </li>
          ))}
        </List>
        </Container>
    );
}