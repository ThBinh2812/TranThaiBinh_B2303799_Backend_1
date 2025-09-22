class contactController {
  create = (req, res) => {
    res.send({ message: "create handle" });
  }

  findAll = (req, res) => {
    res.send({ message: "findAll handle" });
  }

  findOne = (req, res) => {
    res.send({ message: "findOne handle" });
  }

  update = (req, res) => {
    res.send({ message: "update handle" });
  }

  delete = (req, res) => {
    res.send({ message: "delete handle" });
  }

  deleteAll = (req, res) => {
    res.send({ message: "deleteAll handle" });
  }

  findAllFavorite = (req, res) => {
    res.send({ message: "findAllFavorite handle" });
  }
}

export default new contactController;