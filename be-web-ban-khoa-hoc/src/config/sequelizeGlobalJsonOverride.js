import moment from "moment-timezone";
import { Model } from "sequelize";

Model.prototype.toJSON = function () {
  const values = { ...this.get() };

  for (let key in values) {
    if (values[key] instanceof Date) {
      values[key] = moment(values[key])
        .tz("Asia/Ho_Chi_Minh")
        .format("YYYY-MM-DD HH:mm:ss");
    }
  }
  return values;
};
