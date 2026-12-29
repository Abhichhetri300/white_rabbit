#importing docker
import docker 

def get_containers():

    #connect to docker
    client = docker.from_env()

    #Get all the containers
    containers = client.containers.list(all=True)

    #Store container information
    docker_data =  []

    #Getting data 
    for container in containers:
        docker_data.append(
            {
                "name": container.name,
                "status": container.status,
                "id": container.id,
                "image": container.image
            }
        )

    return docker_data
