import { prisma } from "../config/db.js";

const getMovies = async (req, res) => {
  try {
    const movies = await prisma.movie.findMany();
    res.status(200).json({
      status: "success",
      data: {
        movies,
      },
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const getMovie = async (req, res) => {
  try {
    const { id } = req.params;
    const movie = await prisma.movie.findUnique({
      where: {
        id: id,
      },
    });
    if (!movie) {
      return res.status(404).json({
        status: "error",
        message: "Movie not found",
      });
    }
    res.status(200).json({
      status: "success",
      data: {
        movie,
      },
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const createMovie = async (req, res) => {
  try {
    const { title, year, description } = req.body;
    const movie = await prisma.movie.create({
      data: {
        title,
        year,
        description,
      },
    });
    res.status(201).json({
      status: "success",
      data: {
        movie,
      },
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const updateMovie = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, year, description } = req.body;
    const movie = await prisma.movie.update({
      where: {
        id: id,
      },
      data: {
        title,
        year,
        description,
      },
    });
    res.status(200).json({
      status: "success",
      data: {
        movie,
      },
    });
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({
        status: "error",
        message: "Movie not found",
      });
    }
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const deleteMovie = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.movie.delete({
      where: {
        id: id,
      },
    });
    res.status(204).json({
      status: "success",
      data: null,
    });
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({
        status: "error",
        message: "Movie not found",
      });
    }
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

export { getMovies, getMovie, createMovie, updateMovie, deleteMovie };
