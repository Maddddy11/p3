import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import teamsRouter from "./teams";
import evaluationsRouter from "./evaluations";
import adminRouter from "./admin";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/auth", authRouter);
router.use("/teams", teamsRouter);
router.use("/evaluations", evaluationsRouter);
router.use("/admin", adminRouter);

export default router;
